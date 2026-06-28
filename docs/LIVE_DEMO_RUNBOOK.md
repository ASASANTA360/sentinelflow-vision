# Live Demo Runbook

Use only the safe fictional Northstar demo assets for the public demo.

## Prerequisites

- Add `CEREBRAS_API_KEY` to `.env.local`.
- Confirm `.env.local` is ignored by Git.
- Run `npm run lint`.
- Run `npm run build`.
- Start the app with `npm run dev`.

## Demo Steps

1. Open `/analyze`.
2. Select **Load Northstar Demo**.
3. Point out that the incident text is fictional and the physical telemetry panel is simulated training/demo data.
4. Show the phishing screenshot preview.
5. Show the three video key-frame previews. The demo loader uses prepared fictional frames; uploaded videos are processed in-browser with HTML video and canvas into exactly three JPEG key frames.
6. Select **Run Live Analysis**.
7. During processing, show the four specialist agents running in parallel:
   - Threat Agent
   - Vision Evidence Agent
   - Video Evidence Agent
   - Physical Risk Agent
8. After specialists complete, show the Coordinator state.
9. Review the final verdict:
   - Risk level
   - Confidence
   - Human-review requirement
   - Incident narrative
   - Recommended actions
10. Review individual agent cards and their actual returned findings.
11. Review incident timeline and cross-agent correlations.
12. Open the performance panel and identify the **Live Cerebras response timing** label for each specialist and the Coordinator.

## Error Handling To Mention

The live build returns safe categories for missing API key, unsupported file, excessive input size, failed request, invalid JSON, invalid schema, and model-access failure. It never displays, logs, or returns the Cerebras API key.

## Boundaries

- Do not claim the physical telemetry is real.
- Do not use real phishing material, real company credentials, or real access-control data.
- Do not fabricate model output before the request succeeds.
- Do not deploy or push during the local demo.
