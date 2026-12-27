// Entry (validated): copy the bundled wordless robot sourdough image to entry.png.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.jpg");
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const destination = join(outputDir, "entry.png");
const size = statSync(source).size;
if (size === 0 || size > 1048576) throw new Error("image size out of range: " + size);
const head = readFileSync(source).subarray(0, 3);
if (!(head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff)) throw new Error("entry.jpg is not a JPEG");
mkdirSync(outputDir, { recursive: true });
copyFileSync(source, destination);
console.log("Wrote " + destination + " (" + size + " bytes)");
