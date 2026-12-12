import { readFileSync } from "node:fs";
import { valid } from "./validate.js";
import { evaluate, levels } from "./engine.js";
if (!process.argv[2]) throw Error("Usage: node cli.js assessment.json");
const record = JSON.parse(readFileSync(process.argv[2], "utf8"));
if (!valid(record)) throw Error(JSON.stringify(valid.errors));
const result = evaluate(record);
console.log(
  JSON.stringify(
    {
      ...result,
      recommendation: levels[result.level]?.[0] ?? "Insufficient evidence",
      warning: "Unverified policy simulation only. Not a consciousness test.",
    },
    null,
    2,
  ),
);
