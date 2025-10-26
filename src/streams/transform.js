import { Transform } from "stream";
import { stdin, stdout } from "node:process";

const transform = async () => {
  const transform = new Transform({
    transform(chunk, encoding, callback) {
      this.push(chunk.toString().split("").reverse().join(""));
      callback();
    },
  });

  stdin.pipe(transform).pipe(stdout);
};

await transform();
