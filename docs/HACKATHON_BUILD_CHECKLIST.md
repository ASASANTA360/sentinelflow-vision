# Hackathon Build Checklist

## Before Kickoff Complete

- [x] Static Next.js UI shell.
- [x] Planned architecture SVG.
- [x] Architecture documentation and Mermaid source.
- [x] Prepared agent prompt and schema documentation.
- [x] Safe simulated evidence assets.
- [x] Demo scenario using fictional training material.
- [x] README status and build-boundary documentation.

## Live Build After Kickoff

- [x] Add Cerebras client configuration for the live build.
- [x] Use `gemma-4-31b` as the target model.
- [x] Convert prepared image evidence to `image_url` Base64 inputs.
- [x] Add video key-frame extraction for selected frames.
- [x] Configure `reasoning_effort` for planned calls.
- [x] Require strict structured outputs.
- [x] Run specialist agent calls in parallel.
- [x] Run one coordinator call after specialist outputs return.
- [x] Display real `time_info` latency from live responses.
- [x] Add error states for failed, slow, or invalid agent outputs.
- [ ] Add human-review fallback when confidence is low or agent execution fails.

## Testing

- [ ] Unit-test structured output validation after implementation exists.
- [ ] Test image evidence conversion with safe demo assets.
- [ ] Test key-frame extraction with approved demo video material created after kickoff.
- [ ] Test coordinator fallback when one specialist fails.
- [x] Verify no secrets are committed.
- [x] Run `npm run lint`.
- [x] Run `npm run build`.

## Demo Preparation

- [ ] Rehearse a 2-3 minute presenter flow.
- [x] Confirm every evidence item is labeled simulated training/demo material.
- [ ] Confirm no real credentials, real company impersonation, or usable phishing content appears.
- [x] Confirm latency values come from real live responses, not placeholders.
- [x] Confirm the human-review decision is visible.

## Submission

- [ ] Include repository link.
- [ ] Include architecture diagram and docs links.
- [ ] Include concise demo notes.
- [ ] Confirm the submission does not claim pre-kickoff inference functionality.
- [ ] Do not push secrets, deploy unexpectedly, or modify tags during final submission prep.
