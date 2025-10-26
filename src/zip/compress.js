import { pipeline } from "node:stream/promises";
import { createReadStream, createWriteStream } from "fs";
import { createGzip } from "node:zlib";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const compress = async () => {
  const pathToCompressFile = join(
    dirname(fileURLToPath(import.meta.url)),
    "files",
    "fileToCompress.txt"
  );

  const outputFile = join(
    dirname(fileURLToPath(import.meta.url)),
    "files",
    "archive.gz"
  );

  await pipeline(
    createReadStream(pathToCompressFile),
    createGzip(),
    createWriteStream(outputFile)
  );
};

await compress();
