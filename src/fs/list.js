import { readdir } from "fs/promises";
import { existsSync } from "fs";

import { dirname, join } from "path";
import { fileURLToPath } from "url";

const list = async () => {
  const existDir = join(dirname(fileURLToPath(import.meta.url)), "files");

  try {
    if (!existsSync(existDir)) {
      throw new Error("FS operation failed");
    } else {
      const files = await readdir(existDir);
      console.log(files);
    }
  } catch (err) {
    console.log(err);
  }
};

await list();
