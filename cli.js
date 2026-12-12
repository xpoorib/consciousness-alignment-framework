import { markdown } from "./markdown.js";
import { readFileSync } from "node:fs";
import { valid } from "./validate.js";
import { evaluate, levels } from "./engine.js";
if (!process.argv[2])
  throw Error("Usage: node cli.js assessment.json [--markdown]");
const record = JSON.parse(readFileSync(process.argv[2], "utf8"));
if (!valid(record)) throw Error(JSON.stringify(valid.errors));
const result = evaluate(record);
if (process.argv[3] === "--markdown") process.stdout.write(markdown(record));
else
  console.log(
    JSON.stringify(
      {
        ...result,
        recommendation: levels[result.level] ?? "Insufficient evidence",
        warning: "Unverified policy simulation only. Not a consciousness test.",
      },
      null,
      2,
    ),
  );
