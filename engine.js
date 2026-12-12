import protocol from "./protocol.json" with { type: "json" };
export const { indicators, dimensions, levels, gates } = protocol;
export const ids = Object.keys(indicators);
export const group = (k) => ids.filter((id) => id.startsWith(k));
export const blank = (name) => ({
  version: "1.0",
  name,
  answers: {},
  affirmed: [],
  board: "",
  consensus: "",
  agency: "",
});
export const cited = (record, key) =>
  Boolean(record.affirmed?.includes(key) && record[key].trim());
export function evaluate(record) {
  const counts = { B: 0, A: 0, P: 0, E: 0 },
    pending = [],
    complete = [];
  for (const id of ids) {
    const answer = record.answers[id];
    if (!answer?.note.trim() || !answer.status) {
      pending.push(id);
      continue;
    }
    complete.push(id);
    if (answer.status === "supported" && id[0] !== "P") counts[id[0]]++;
  }
  const { B, A, E } = counts;
  const candidate = B >= 3 && A >= 2;
  const review = candidate && E >= 2;
  // Levels 3 and 4 require separate external evidence, not a higher CEP total.
  const level = cited(record, "consensus")
    ? cited(record, "agency")
      ? 4
      : 3
    : review && cited(record, "board")
      ? 2
      : candidate
        ? 1
        : ids
              .filter((id) => id[0] !== "P")
              .every(
                (id) =>
                  complete.includes(id) &&
                  record.answers[id].status === "negative",
              )
          ? 0
          : null;
  return {
    counts,
    pending,
    complete,
    level,
    needsBoard: review && !cited(record, "board"),
    unverified: true,
  };
}

// Count documented answers, including inconclusive results, separately from support.
export function coverage(record) {
  const { complete } = evaluate(record);
  return dimensions.map(([key, name]) => {
    const members = group(key);
    const documented = members.filter((id) => complete.includes(id)).length;
    return { key, name, documented, total: members.length };
  });
}

// An external decision about the source revision must not authorize a new one.
export function duplicate(record, name) {
  return { ...blank(name), answers: structuredClone(record.answers) };
}
