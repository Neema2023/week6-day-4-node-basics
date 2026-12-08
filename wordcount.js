import { readFile } from "node:fs/promises";

const [file] = process.argv.slice(2);
if (!file) {
  console.error("Usage: node wordcount.js <file>");
  process.exit(1);
}

try {
  const text = await readFile(file, "utf8");
  const lines = text === "" ? 0 : text.replace(/\r?\n$/, "").split(/\r?\n/).length;
  const words = text.split(/\s+/).filter(Boolean).length;
  console.log(`Lines: ${lines}\nWords: ${words}\nCharacters: ${text.length}`);
} catch (error) {
  console.error(error.code === "ENOENT" ? `File not found: ${file}` : `Could not read file: ${error.message}`);
  process.exit(1);
}
