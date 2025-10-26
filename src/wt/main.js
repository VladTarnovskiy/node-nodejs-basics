import { Worker } from "node:worker_threads";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

import { cpus } from "os";

const performCalculations = async () => {
  const workers = new Array(cpus().length).fill(0).map((_item, index) => {
    return new Promise((resolve, reject) => {
      const path = join(dirname(fileURLToPath(import.meta.url)), "worker.js");
      const worker = new Worker(path, {
        workerData: 10 + index,
      });
      worker.on("message", (data) => resolve({ status: "resolved", data }));
      worker.on("error", () => resolve({ status: "error", data: null }));
    });
  });

  Promise.all(workers).then((data) => console.log(data));
};

await performCalculations();
