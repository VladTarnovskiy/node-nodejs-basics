import { fork } from "child_process";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const spawnChildProcess = async (args) => {
  const scriptPath = join(
    dirname(fileURLToPath(import.meta.url)),
    "files",
    "script.js"
  );
  fork(scriptPath, args);
};

spawnChildProcess(["R", "S", "S", "C", "H", "O", "O", "l"]);
