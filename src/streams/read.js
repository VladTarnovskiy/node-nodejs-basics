import { createReadStream } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";
import { stdout } from "node:process";

const read = async () => {
  const path = join(
    dirname(fileURLToPath(import.meta.url)),
    "files",
    "fileToRead.txt"
  );
  createReadStream(path, { encoding: "utf8" }).pipe(stdout);
};

await read();
