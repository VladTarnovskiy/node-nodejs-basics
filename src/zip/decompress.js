import { pipeline } from "node:stream/promises";
import { createReadStream, createWriteStream } from "fs";
import { createGunzip } from "node:zlib";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const decompress = async () => {
  const outputFile = join(
    dirname(fileURLToPath(import.meta.url)),
    "files",
    "fileToCompress.txt"
  );

  const pathToDecompressFile = join(
    dirname(fileURLToPath(import.meta.url)),
    "files",
    "archive.gz"
  );

  await pipeline(
    createReadStream(pathToDecompressFile),
    createGunzip(),
    createWriteStream(outputFile)
  );
};

await decompress();
