import { parseArgs } from "node:util";

const usage = () => {
  console.error("Usage: node greet.js <name> [--lang=en|rw]");
  process.exit(1);
};

const readArgs = () => {
  try {
    return parseArgs({ allowPositionals: true, options: { lang: { type: "string", default: "en" } } });
  } catch {
    return usage();
  }
};

const { values, positionals } = readArgs();
const [name] = positionals;
const greetings = { en: "Hello", rw: "Muraho" };

if (!name || !Object.hasOwn(greetings, values.lang)) usage();
console.log(`${greetings[values.lang]} ${name}!`);
