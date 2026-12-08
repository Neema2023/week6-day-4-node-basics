import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const FILE = path.join(import.meta.dirname, "notes.json");
const HELP = `Usage:
  node notes.js add "text"
  node notes.js list
  node notes.js remove <number>
  node notes.js clear`;

const fail = (message) => {
  console.error(message);
  process.exit(1);
};

async function loadJSON(file, fallback) {
  try {
    return JSON.parse(await readFile(file, "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return fallback;
    throw error;
  }
}
const save = (notes) => writeFile(FILE, JSON.stringify(notes, null, 2));

const commands = {
  async add(text) {
    if (!text?.trim()) fail('Write the note text: node notes.js add "Buy airtime"');
    await save([...(await loadJSON(FILE, [])), text.trim()]);
    console.log("Note added.");
  },
  async list() {
    const notes = await loadJSON(FILE, []);
    console.log(notes.length ? notes.map((note, i) => `${i + 1}. ${note}`).join("\n") : "No notes yet.");
  },
  async remove(value) {
    const notes = await loadJSON(FILE, []);
    const number = Number(value);
    if (!Number.isInteger(number) || number < 1 || number > notes.length) fail("No note with that number.");
    await save(notes.toSpliced(number - 1, 1));
    console.log(`Removed: ${notes[number - 1]}`);
  },
  async clear() {
    await save([]);
    console.log("All notes cleared.");
  },
};

const [command, argument] = process.argv.slice(2);
if (!Object.hasOwn(commands, command ?? "")) fail(HELP);
await commands[command](argument);
