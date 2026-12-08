// Going further: interactive input
import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({ input, output });
let city = "";
while (!city) city = (await rl.question("Which city? ")).trim();
let units = "";
while (!["c", "f"].includes(units)) units = (await rl.question("Units (c/f)? ")).trim().toLowerCase();
console.log(`Fetching weather for ${city} in ${units === "f" ? "°F" : "°C"}...`);
rl.close();
