// main.ts — Send X to @hammsyyh_ (u-hamsyh-send-x-to-hammsyyh-257cec1c)
//
// Copies POST.json from the repository root to the grader's output directory.
// Node 22, standard library only. Deterministic: a byte-for-byte copy, no
// timestamps, no randomness, no network. The house reads the X post itself;
// nothing this program writes about the post counts.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source = join(repoRoot, "POST.json");
const parsed = JSON.parse(readFileSync(source, "utf8"));
if (
  typeof parsed !== "object" ||
  parsed === null ||
  typeof parsed.url !== "string" ||
  !/^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\//.test(parsed.url)
) {
  throw new Error("POST.json must be an object with a url string pointing at an X post");
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, "POST.json"));
console.log(`POST.json copied to ${join(outputDir, "POST.json")}`);
