import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { join } from "node:path";

// Cutest Kitten Picture Showdown — make.fun entry ($2).
// The entry is one AI-generated picture: a tiny cream kitten fast asleep
// on an open picture book, one tiny paw resting on the page as if it fell
// asleep mid-story, in warm golden-hour window light.
// main.ts copies the shipped JPEG to $MAKEFUN_OUTPUT_DIR/entry.png.
// Gate: the output must be a whole PNG or JPEG, at most 1 MiB, 1024x1024.

const ONE_MIB = 1024 * 1024;
const SOURCE = join(import.meta.dirname, "kitten.jpg");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const entryPath = join(outputDir, "entry.png");
copyFileSync(SOURCE, entryPath);

const { size } = statSync(entryPath);
if (size > ONE_MIB) {
  console.error(`Entry image must be at most 1 MiB, got ${size} bytes.`);
  process.exit(1);
}

console.log(`Wrote entry image to ${entryPath} (${size} bytes).`);
