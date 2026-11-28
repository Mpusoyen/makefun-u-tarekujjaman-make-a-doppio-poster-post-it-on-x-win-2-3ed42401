// Doppio X poster entry: hand in the post by copying POST.json to the output.
// The house reads the post itself through X's public embed and writes its own
// counts beside it; this program's only job is to place POST.json where the
// grader expects it, byte for byte as committed.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = join(here, "POST.json");
const target = join(outputDir, "POST.json");

// Fail loudly rather than hand in an empty entry if POST.json is malformed.
const post = JSON.parse(readFileSync(source, "utf8")) as { url?: unknown };
if (typeof post.url !== "string" || !post.url.includes("/status/")) {
  throw new Error("POST.json must hold an X post url");
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, target);

console.log(`handed in ${post.url} -> ${target}`);
