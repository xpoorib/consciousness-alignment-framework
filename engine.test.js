import { markdown } from "./markdown.js";
import { coverage, duplicate } from "./engine.js";
import test from "node:test";
import assert from "node:assert/strict";
import { blank, evaluate, ids, group } from "./engine.js";
import { valid } from "./validate.js";
const rate = (r, keys, status = "supported") => {
  for (const key of keys) r.answers[key] = { status, note: "test evidence" };
  return r;
};
const candidate = () => rate(blank("pilot"), ["B1", "B2", "B3", "A1", "A2"]);
test("26 indicators; incomplete data never defaults to zero", () => {
  assert.deepEqual(
    ["B", "A", "P", "E"].map((k) => group(k).length),
    [8, 6, 5, 7],
  );
  const r = blank("pilot");
  assert.equal(evaluate(r).pending.length, 26);
  assert.equal(evaluate(r).level, null);
  rate(
    r,
    ids.filter((id) => !id.startsWith("P")),
    "negative",
  );
  assert.equal(evaluate(r).level, 0);
  rate(r, ["A6"], "unclear");
  assert.equal(evaluate(r).level, null);
});
test("both gates and nonempty notes required for level one", () => {
  const r = candidate();
  assert.equal(evaluate(r).level, 1);
  r.answers.A2.note = "  ";
  assert.equal(evaluate(r).level, null);
  rate(r, ["A2", "B1"], "negative");
  rate(r, ["A3"]);
  assert.equal(evaluate(r).level, null);
});
test("ethical risk requires review, not just counts", () => {
  const r = rate(candidate(), ["E1", "E6"]);
  assert.equal(evaluate(r).level, 1);
  assert.ok(evaluate(r).needsBoard);
  r.board = "review";
  assert.equal(evaluate(r).level, 1);
  r.affirmed = ["board"];
  assert.equal(evaluate(r).level, 2);
  rate(r, ["E6"], "unclear");
  assert.equal(evaluate(r).level, 1);
});
test("consensus is distinct from agency; claims remain unverified", () => {
  const r = blank("pilot");
  r.agency = "source";
  assert.equal(evaluate(r).level, null);
  r.consensus = "citation";
  assert.equal(evaluate(r).level, null);
  r.affirmed = ["consensus", "agency"];
  assert.equal(evaluate(r).level, 4);
  assert.ok(evaluate(r).unverified);
  r.agency = " ";
  assert.equal(evaluate(r).level, 3);
});
test("reflection cannot count toward thresholds; schema rejects unknown ids and versions", () => {
  const r = rate(candidate(), group("P"), "reviewed");
  assert.ok(valid(r));
  assert.equal(evaluate(r).level, 1);
  assert.ok(!valid({ ...r, version: "2" }));
  assert.ok(!valid({ ...r, extra: true }));
  assert.ok(!valid(rate(r, ["P1"])));
  rate(r, ["P1"], "reviewed");
  assert.ok(!valid(rate(r, ["X1"])));
});
test("external affirmations require citations and are limited to known gates", () => {
  const r = blank("pilot");
  r.affirmed = ["consensus"];
  assert.ok(valid(r));
  assert.equal(evaluate(r).level, null);
  r.affirmed = ["false"];
  assert.ok(!valid(r));
  delete r.affirmed;
  r.consensus = "no consensus";
  assert.ok(valid(r));
  assert.equal(evaluate(r).level, null);
});

test("coverage tracks documentation separately from support", () => {
  const r = rate(blank("pilot"), ["B1", "B2"], "unclear");
  rate(r, ["P5"], "reviewed");
  r.answers.B2.note = " ";
  assert.deepEqual(
    coverage(r).map(({ documented, total }) => [documented, total]),
    [
      [1, 8],
      [0, 6],
      [1, 5],
      [0, 7],
    ],
  );
  assert.equal(evaluate(r).counts.B, 0);
});
test("duplicates have independent evidence and no inherited external decisions", () => {
  const original = candidate();
  original.consensus = "test citation";
  original.affirmed = ["consensus"];
  const copy = duplicate(original, "Second revision");
  assert.ok(valid(copy));
  assert.equal(copy.consensus, "");
  assert.deepEqual(copy.affirmed, []);
  assert.equal(evaluate(original).level, 3);
  assert.equal(evaluate(copy).level, 1);
  copy.answers.B1.note = "changed";
  assert.equal(original.answers.B1.note, "test evidence");
});
test("Markdown keeps pending ratings distinct and treats notes as literal text", () => {
  const r = candidate();
  r.answers.B1.note = "";
  r.answers.B2.note = "trial\n# heading\n<script>";
  const text = markdown(r);
  assert.match(text, /Insufficient evidence/);
  assert.match(text, /supported \(pending\)/);
  assert.match(text, /    # heading\n    <script>/);
  assert.equal(text.match(/^### /gm).length, 26);
});
