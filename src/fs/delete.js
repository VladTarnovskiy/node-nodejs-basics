import { existsSync } from "fs";
import { unlink } from "fs/promises";

import { dirname, join } from "path";
import { fileURLToPath } from "url";

const remove = async () => {
  const path = join(
    dirname(fileURLToPath(import.meta.url)),
    "files",
    "fileToRemove.txt"
  );

  try {
    if (!existsSync(path)) {
      throw new Error("FS operation failed");
    }
    await unlink(path);
  } catch (err) {
    console.log(err);
  }
};

await remove();
