import { writeFile } from "fs/promises";
import { existsSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const create = async () => {
  const path = join(
    dirname(fileURLToPath(import.meta.url)),
    "./files",
    "fresh.txt"
  );
  const data = "I am fresh and young";
  try {
    if (existsSync(path)) {
      throw new Error("FS operation failed");
    }
    await writeFile(path, data);
  } catch (err) {
    console.log(err);
  }
};

await create();
