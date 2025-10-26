import fs from "fs/promises";
import { existsSync } from "fs";

import { dirname, join } from "path";
import { fileURLToPath } from "url";

const rename = async () => {
  const wrongFile = join(
    dirname(fileURLToPath(import.meta.url)),
    "files",
    "wrongFilename.txt"
  );
  const newFile = join(
    dirname(fileURLToPath(import.meta.url)),
    "files",
    "properFilename.md"
  );

  try {
    if (!existsSync(wrongFile) || existsSync(newFile)) {
      throw new Error("FS operation failed");
    } else {
      fs.rename(wrongFile, newFile);
    }
  } catch (err) {
    console.log(err);
  }
};

await rename();
