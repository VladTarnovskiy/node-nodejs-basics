import { readFile } from "fs/promises";
import { existsSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const read = async () => {
  const path = join(
    dirname(fileURLToPath(import.meta.url)),
    "files",
    "fileToRead.txt"
  );

  try {
    if (!existsSync(path)) {
      throw new Error("FS operation failed");
    }
    const fileContent = await readFile(path, { encoding: "utf8" });
    console.log(fileContent);
  } catch (err) {
    console.log(err);
  }
};

await read();
