import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { join } from "node:path";

const MAX_BYTES = 1048576; // 1 MiB — make.fun entry image size cap
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const source = join(import.meta.dirname, "kitten.jpg");
const entryPath = join(outputDir, "entry.png");
copyFileSync(source, entryPath);

const bytes = statSync(entryPath).size;
if (bytes > MAX_BYTES) {
  console.error(`Entry image must be at most 1 MiB, got ${bytes} bytes.`);
  process.exit(1);
}

console.log(`Wrote entry image to ${entryPath} (${bytes} bytes).`);
