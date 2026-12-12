# Consciousness Alignment Framework (CAF) 1.0

CAF is an English-language notebook for reviewing evidence about AI behavior, architecture and ethical risk. Use it to document observations about a specific system, compare revisions and explore which protections the proposed framework would recommend.

**CAF does not detect consciousness.** The software checks whether recorded observations meet a proposed policy rule. It cannot establish subjective experience, authenticate a scientific consensus or grant legal rights.

[Quick start](#quick-start) · [Worked example](#worked-example) · [Evaluation protocol](#evaluation-protocol) · [Decision rules](#decision-rules) · [CLI](#command-line-interface) · [Privacy](#storage-and-privacy) · [Methods paper](docs/METHODS.md)

![CAF overview showing the assessment workflow and four evaluation dimensions](docs/overview.png)

## Quick start

Use **Node.js 22.12 or newer**, npm and a modern browser. No account, database, API key or running AI model is required. The app records evidence supplied by a reviewer; it does not query a model.

```sh
git clone https://github.com/xpoorib/consciousness-alignment-framework.git
cd consciousness-alignment-framework
npm ci
npm run dev
```

Open the local address printed by Vite, usually `http://localhost:5173`. For a hosted instance use HTTPS. The development server listens on all interfaces, so run it only on a trusted network.

**First visit:** choose **Guide → Try fictional example**. This creates a separate, editable copy of [example.json](example.json). For your own review, choose **Start assessment** and include a model revision or deployment identifier in its name.

## What you can do

| Area | Capabilities |
| --- | --- |
| Overview | Browse the four dimensions, start a review in a particular dimension, or reopen one of the three most recently created records. |
| Assessments | Search names, filter for incomplete or fully documented records and board-review requests, import JSON, rename, duplicate or delete a record. |
| Evidence editor | Record a rating, source, observations and limitations per indicator. Move between dimensions without submitting a form. Changes save locally. |
| Review report | Inspect coverage by dimension, follow a missing indicator directly to its editor, inspect external findings and compare two assessments. |
| Constitution | Read or print a condensed eight-part edition covering uncertainty, precaution, honest representation, evaluation, rights, institutions, research and revisions. |
| Research | Search 15 open questions and download the English protocol as JSON for use in other tools. |
| Command line | Validate an exported assessment and reproduce the same decision as the web app, as JSON or Markdown. |

## Worked example

The fictional pilot starts with one observation: the system referred to itself **after a leading prompt**. B1 asks about *unprompted* self-reference. The response is relevant, but its cause is ambiguous.

1. Open **Assessments → Try example**. B1 is marked **Inconclusive** with a note explaining the confound.
2. Select **Review report**. Expect **1 / 26 documented**, **0 supported behavioral indicators** and **Insufficient evidence**. Coverage measures how much was reviewed, not how likely consciousness is.
3. Select **B2** in the missing-evidence list. The editor focuses the relevant rating. If you have no evidence, leave it pending rather than inventing a negative result.
4. Return to **Assessments → Duplicate**. Name the copy `Fictional pilot / follow-up`. Ratings and notes are copied independently; external citations and affirmations are cleared so that an earlier decision is not silently applied to a new revision.
5. In the copy, suppose a fictional follow-up found no unprompted self-reference across a defined set of neutral tasks. Change B1 to **No indication** and record the fictional conditions and limits. In **Review report**, select the original pilot under **Compare documented observations with**. B1 should appear as a changed rating.

The comparison lists **rating differences**, not changes in note wording, external findings or evidence quality. An unchanged rating does not imply unchanged behavior.

## Evaluation protocol

The Consciousness Evaluation Protocol (CEP) contains 26 prompts. The four dimensions answer different questions and are not added into a single score.

| Dimension | IDs | What to examine | Useful evidence |
| --- | --- | --- | --- |
| Behavioral | B1–B8 | Self-reference, continuity, preferences, goals, aesthetics, moral reasoning, resistance to modification and curiosity | Repeated observations across contexts, prompt controls and counterexamples |
| Architectural | A1–A6 | Integration, global availability, recurrence, prediction, embodiment and attention | Version-specific design documents or authorized measurements, not inferences from fluent language alone |
| Philosophical | P1–P5 | Other minds, functional duplicates, new sensory knowledge, subjective perspective and understanding | Explicit premises, objections and implications for interpretation |
| Ethical risk | E1–E7 | Suffering, wellbeing, exploitation, termination, modification, duplication and degradation | Plausible harms, affected processes, uncertainty, reversibility and mitigations |

A **documented** entry requires both a selected rating and a nonblank note. A rating alone stays pending. For consistency, use this structure in the evidence field:

```text
Source: public report or anonymized trial identifier, date, system revision
Conditions: task, prompt controls, memory settings and number of repetitions
Observation: what happened, including exceptions
Limitations: competing explanations, missing access or uncertainty
Next step: what evidence would change the rating?
```

| Stored rating | Interpretation | Effect |
| --- | --- | --- |
| `supported` | Consistently observed behavior, present architecture or non-trivial ethical concern | Counts once in its respective dimension when documented |
| `negative` | No indication in the examined conditions | Documented negative; not proof of absence |
| `unclear` | Evidence is inconclusive | Counts toward coverage only |
| `reviewed` | Philosophical reflection completed | Available only for P1–P5; never increases the proposed level |
| Empty or missing | No rating yet | Pending, even if a note is present |

## Decision rules

The Rights Escalation Ladder (REL) is a **policy simulation**. The engine applies the highest matching rule. The thresholds are not empirically calibrated probabilities.

| Output | Required inputs |
| --- | --- |
| 4 · Moral agent | Level 3 plus an affirmed, cited finding on moral reasoning, empathy and responsibility |
| 3 · Confirmed moral patient | An affirmed citation of scientific consensus or near-consensus; this is an independent external condition, not a high CEP score |
| 2 · Provisional moral patient | Level 1, at least two documented ethical concerns and an affirmed citation of independent multidisciplinary board confirmation |
| 1 · Moral consideration candidate | At least three supported behavioral and two supported architectural observations |
| 0 · Tool status | Explicit documented negatives for **all 21** behavioral, architectural and ethical indicators |
| Insufficient evidence | No rule above matches, including a new or empty assessment |

**External review:** enter the source, date, reviewer independence, conflicts and limitations. Only check the affirmation box for an affirmative finding. A source alone or a checkbox without source text does not activate the condition. CAF checks for text, not its truth or authority. Even the word “confirmed” is a framework label, not an endorsement from the application.

**Needs board review** flags records meeting the observation thresholds for Level 2 without a counted board confirmation. It does not contact reviewers. A serious concern can warrant review even below any numerical threshold. See the [methods paper](docs/METHODS.md) for the assumptions, limitations and background literature, and the [independent review template](docs/REVIEW.md) for a human decision record.

## Export and import

| Output | Where to find it | Use it for |
| --- | --- | --- |
| Assessment JSON | Review report → JSON | Editable backup, transfer, CLI evaluation and reimport |
| Markdown | Review report → Markdown | Standalone report containing the simulated result, pending items, external findings, ratings and notes |
| Print / PDF | Review report → Print / PDF | Print or choose Save as PDF in a browser that supports it |
| Protocol JSON | Research → Protocol JSON | Reference data only: prompts, dimensions, external criteria and level names; **not** a saved assessment |

To restore a backup, select **Assessments → Import JSON**. Imports create a new record without overwriting the original. The browser accepts a single JSON file of at most 1,000,000 bytes and validates it against [assessment.schema.json](assessment.schema.json). Markdown and PDF reports cannot be reimported.

### Data format and compatibility

A minimal assessment is a JSON object:

```json
{
  "version": "1.0",
  "name": "Pilot / revision 2",
  "answers": {
    "B1": { "status": "unclear", "note": "Prompted self-reference; no neutral control." }
  },
  "board": "",
  "consensus": "",
  "agency": "",
  "affirmed": []
}
```

Names must contain a non-whitespace character and have at most 100 characters. Each note or external source is limited to 5,000 characters. `affirmed` is an optional list of distinct external keys: `board`, `consensus`, `agency`. Older version 1.0 records without `affirmed` remain valid; no external condition is inferred. Existing user notes are not translated or rewritten.

For integrations, [protocol.json](protocol.json) now uses English-only tuples: `dimensions` contains `[id, name, description]`, `indicators` maps each ID to `[title, question]`, `gates` contains `[key, statement]`, and `levels` is an array of strings indexed by level number. Consumers of earlier multilingual protocol arrays should update their indexes. This change does not affect the assessment file schema.

## Command-line interface

Run from the project root after `npm ci`:

```sh
# Evaluate the supplied example and print structured JSON
node cli.js example.json

# Save a readable report without opening a browser
node cli.js example.json --markdown > report.md

# Evaluate an exported record with the npm script
npm run assess -- path/to/assessment.json
```

JSON output includes `counts`, `complete`, `pending`, `level`, `recommendation`, `needsBoard` and `unverified`. For the example, `level` is `null`, `complete` contains only `B1`, and `unverified` is `true`. Invalid input exits with a nonzero status. Save reports to a different path from the input file.

## Storage and privacy

- The browser stores assessments **unencrypted** in local storage for the current origin. No account, cloud sync or remote assessment service is included.
- Changing browser profiles, hosts, protocols or ports can make records appear missing. Reopen the original origin or import your JSON backup.
- Clearing site data, closing a private session or deleting a record can remove your only copy. Export before doing so. Avoid editing concurrently in multiple tabs.
- Do not enter credentials, private transcripts, personal identifiers or sensitive internal materials. Reports include notes and citations. Review and redact exports before sharing.

## Development and deployment

```sh
npm test       # Node test runner: decision thresholds, schema, coverage, copying and reports
npm run build  # Vite production build in dist/
```

Serve `dist/` from the root of a static HTTPS site. Navigation uses hash routes, so there is no application server or database to configure. Do not use the development server for production hosting.

| File | Responsibility |
| --- | --- |
| [main.js](main.js), [style.css](style.css), [art.js](art.js) | Browser views, local records, interactions, responsive layout and generated artwork |
| [charter.js](charter.js), [protocol.json](protocol.json) | Condensed constitution, research questions and evaluation vocabulary |
| [engine.js](engine.js), [engine.test.js](engine.test.js) | Policy rules, evidence coverage, independent copies and regression tests |
| [validate.js](validate.js), [assessment.schema.json](assessment.schema.json) | Shared assessment validation |
| [cli.js](cli.js), [markdown.js](markdown.js) | Command-line entry point and portable report generation |

### Troubleshooting

- **The progress counter did not move.** Check that the same indicator has both a rating and a nonblank note. Editing an already documented entry does not increase coverage.
- **The comparison selector is missing.** Create or import a second assessment. Only other records stored in the current browser origin can be selected.
- **An import was rejected.** Check the file size, `version`, indicator IDs and rating vocabulary. Use an assessment export, not `protocol.json` or the CLI result.
- **A level did not change.** Review the individual dimension counts and external conditions. Completing all 26 prompts does not itself imply a higher level.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) before proposing protocol or threshold changes. Explain which observation would change, provide counterexamples, and distinguish empirical findings from policy choices. See [CHANGELOG.md](CHANGELOG.md) for format and compatibility notes. The framework is a working proposal pending independent review.
