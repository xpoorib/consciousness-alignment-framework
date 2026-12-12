# Proposing a CAF change

For a protocol change, describe the affected IDs, motivating evidence, alternative explanations, stakeholder risks and a case where the change would alter a decision. Label empirical claims separately from proposed ethical commitments. Include dissent and relevant funding or conflicts. Never post confidential transcripts, personal information or whistleblower identities.

1. Use clear English in all interface text, documentation, examples and protocol data. Avoid leading questions and distinguish a missing observation from a negative one.
2. Update `protocol.json`, `charter.js`, schema, examples and methods where applicable. Preserve stable IDs. For incompatible changes, specify migration and version handling; do not silently reinterpret old records.
3. Test both sides of each threshold and missing-data cases. Run `npm test` and `npm run build`. Check keyboard navigation, narrow screens, import/export and print preview.
4. For substantive revisions, seek independent multidisciplinary review using [the review template](docs/REVIEW.md). Include counterarguments and relevant system outputs as data, not privileged testimony. Do not describe a draft as independently approved before review.
5. Publish the rationale, review status and compatibility notes in `CHANGELOG.md`. Revisit disputed rules when new evidence, architecture changes, philosophical developments or deployment cases expose limitations.
