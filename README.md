# Consciousness Alignment Framework · CAF 1.0

A bilingual (English / فارسی) evidence notebook and policy simulator. It helps reviewers distinguish observations about an AI system from assumptions about subjective experience. **It does not detect consciousness, confer rights or certify scientific consensus.**

## Try it

Use Node.js 22.12 or newer and npm.

```sh
npm ci
npm run dev
```

Open the address printed by Vite. Choose **EN → فارسی** for a right-to-left interface. No API key, model connection or database is needed.

1. Read the eight-part **Constitution** or browse a dimension on the overview.
2. Start an assessment with a system name and revision, or import [example.json](example.json) under **Assessments**. The example is fictional.
3. Record a rating and a note per observation. Include the source, controls, test conditions and alternative explanations. Mark unclear evidence *Inconclusive*; do not turn missing access into a negative result.
4. For external findings, enter a reference and explicitly affirm it only when justified. The software cannot authenticate sources.
5. Open **Review report** to see the proposed level, missing observations and review requirements. Compare ratings with a second saved assessment, export the record as JSON or print to PDF. Import creates a separate copy. Research contains 15 searchable questions and a protocol download.

Records are stored **unencrypted in this browser's local storage** for the current origin. They are not synced between devices. Clearing site data removes them. Do not enter secrets, private transcripts or identifying data. Use one editing tab at a time and export backups before changing hosts.

## Reproduce a review

```sh
node cli.js example.json    # JSON result; invalid input exits nonzero
npm test                    # engine and import schema
npm run build               # production site in dist/
```

Serve `dist/` from an HTTPS origin at the domain root. Use HTTPS or localhost for browser UUID generation. The app uses hash routes; no application server is required.

- [Protocol data](protocol.json): B1–B8, A1–A6, P1–P5, E1–E7. Indicator tuples are `[English title, English question, Persian title, Persian question]`.
- [Assessment JSON Schema](assessment.schema.json): versioned interchange format. Optional `affirmed` lists external findings. Old records without it do not count those findings. The browser limits imports to 1 MB.
- [Constitution](charter.js): condensed bilingual reading edition of the supplied framework, not a verbatim reproduction. [Engine](engine.js): shared by CLI and browser.
- [Methods paper](docs/METHODS.md) · [Review and annual reporting template](docs/REVIEW.md) · [Contributing](CONTRIBUTING.md) · [Change log](CHANGELOG.md)

## راهنمای کوتاه

از منوی زبان، فارسی را انتخاب کنید. در «ارزیابی‌ها» یک پرونده بسازید یا فایل نمونه را وارد کنید. برای هر شاخص، هم وضعیت و هم شواهد را بنویسید. «نامشخص» با «نشانه‌ای نیست» تفاوت دارد. نتیجهٔ گزارش فقط شبیه‌سازی سیاست پیشنهادی است، نه تشخیص آگاهی. داده‌ها تنها در همین مرورگر ذخیره می‌شوند؛ برای پشتیبان‌گیری از گزارش، خروجی JSON بگیرید.
