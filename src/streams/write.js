import { createWriteStream } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";
import { stdin } from "node:process";

const write = async () => {
  const path = join(
    dirname(fileURLToPath(import.meta.url)),
    "files",
    "fileToWrite.txt"
  );

  stdin.pipe(createWriteStream(path));
};

await write();
