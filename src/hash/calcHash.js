import { createReadStream } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";
import { createHash } from "crypto";

const calculateHash = async () => {
  const path = join(
    dirname(fileURLToPath(import.meta.url)),
    "files",
    "fileToCalculateHashFor.txt"
  );

  const hash = createHash("sha256");
  const rs = createReadStream(path);
  rs.on("data", (chunk) => hash.update(chunk));
  rs.on("end", () => console.log(hash.digest("hex")));
};

await calculateHash();
