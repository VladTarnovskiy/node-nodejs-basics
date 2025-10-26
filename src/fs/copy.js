import { readdir, copyFile, mkdir } from "fs/promises";
import { existsSync } from "fs";

import { dirname, join } from "path";
import { fileURLToPath } from "url";

const copy = async () => {
  const existDir = join(dirname(fileURLToPath(import.meta.url)), "files");
  const newDir = join(dirname(fileURLToPath(import.meta.url)), "files_copy");

  try {
    if (existsSync(newDir)) {
      throw new Error("FS operation failed");
    } else {
      await mkdir(newDir);
      const files = await readdir(existDir);

      files.forEach((item) => {
        const oldFilePath = join(existDir, item);
        const newFilePath = join(newDir, item);

        copyFile(oldFilePath, newFilePath);
      });
    }
  } catch (err) {
    console.log(err);
  }
};

await copy();
