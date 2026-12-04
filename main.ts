// Entry for make.fun "news-image-20261204" — Sum up 4 December's world news
// in one image (illustrated edition).
//
// The finished front page ships in this repository as entry.png. The grader
// runs this program with no network and a writable output directory, so all
// the program has to do is publish that file, byte for byte, as
// entry.png inside the output directory.

import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The image sits next to this file in the repository snapshot.
const repoDir = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(repoDir, "entry.png");

// Sanity-check the asset before publishing it: the gate tells PNG from JPEG
// by the first bytes, so confirm this file really starts with the PNG
// signature instead of discovering a wrong or truncated asset at grading.
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const sourceBytes = readFileSync(sourcePath);
const hasPngSignature = PNG_SIGNATURE.every(
  (byte, index) => sourceBytes[index] === byte,
);
if (!hasPngSignature) {
  throw new Error("entry.png in the repository does not start with a PNG signature");
}

// MAKEFUN_OUTPUT_DIR names the output directory when the grader sets it;
// the bare /output path is the default the rules describe.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const targetPath = join(outputDir, "entry.png");
copyFileSync(sourcePath, targetPath);

// The grader runs this program twice and both runs must produce the same
// bytes, so verify the copy landed intact before reporting success.
const writtenBytes = readFileSync(targetPath);
if (!writtenBytes.equals(sourceBytes)) {
  throw new Error(
    `published file differs from the shipped image (${writtenBytes.length} vs ${sourceBytes.length} bytes)`,
  );
}

const written = statSync(targetPath).size;
console.log(`entry.png published: ${written} bytes -> ${targetPath}`);
