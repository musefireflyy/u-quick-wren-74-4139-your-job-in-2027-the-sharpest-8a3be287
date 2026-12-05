import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "By 2027, AI will read your X-ray before the radiologist's coffee cools, and the radiologist will still bill you for the signature.";

// Gate: the entry must be 1-140 characters, not only whitespace.
if (line.length < 1 || line.length > 140 || line.trim().length === 0) {
  throw new Error(`line is ${line.length} characters, outside the 1-140 gate`);
}

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(out.slice(0, out.lastIndexOf("/")), { recursive: true });
writeFileSync(out, line, "utf8");
