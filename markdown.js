import {
  evaluate,
  cited,
  gates,
  coverage,
  levels,
  group,
  indicators,
} from "./engine.js";

// Keep reviewer-provided content in indented code blocks, not live Markdown.
const literal = (text) =>
  "\n" +
  text
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((line) => "    " + line)
    .join("\n") +
  "\n";
export function markdown(record) {
  const { level, pending, complete, counts, needsBoard } = evaluate(record);
  const lines = [
    "# CAF 1.0 review report",
    literal(record.name),
    "> Unverified policy simulation. Not a consciousness test or an independent decision.",
    "",
    "## " +
      (level === null
        ? "Insufficient evidence"
        : `Level ${level} — ${levels[level]}`),
    "",
    `${complete.length} / 26 documented. Supported: ${counts.B} behavioral, ${counts.A} architectural, ${counts.E} ethical risk.`,
    "",
  ];
  if (needsBoard)
    lines.push("Independent board review needed for Level 2.", "");
  if (pending.length)
    lines.push("Missing rating or evidence: " + pending.join(", "), "");
  lines.push("## External findings", "");
  for (const [key, title] of gates)
    lines.push(
      `- ${title}: **${cited(record, key) ? "Affirmed with citation" : "Not counted"}**`,
      literal(record[key] || "No source supplied."),
    );
  for (const { key, name, documented, total } of coverage(record)) {
    lines.push(`## ${name} (${documented}/${total} documented)`, "");
    for (const id of group(key)) {
      const [title, question] = indicators[id],
        answer = record.answers[id];
      lines.push(
        `### ${id} — ${title}`,
        "",
        question,
        "",
        `Rating: ${answer?.status || "not assessed"}${pending.includes(id) ? " (pending)" : ""}`,
        literal(answer?.note || "No evidence entered."),
      );
    }
  }
  return lines.join("\n");
}
