import fs from "node:fs";
import path from "node:path";

const sentence = "The bus driver waited ten extra seconds for you this morning, and somewhere in his logbook of small mercies, your name is now underlined twice.";

if (sentence.length < 1 || sentence.length > 280) {
  throw new Error("sentence length out of range");
}

for (const ch of sentence) {
  const n = ch.codePointAt(0) as number;
  if ((n < 32 && n !== 10) || n === 127) {
    throw new Error("sentence contains a control character");
  }
}

const botDir = process.env.MAKEFUN_BOT_DIR ?? process.cwd();
const outEnv = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
const outDir = path.isAbsolute(outEnv) ? outEnv : path.join(botDir, outEnv);

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), sentence, "utf8");
console.log(sentence);
