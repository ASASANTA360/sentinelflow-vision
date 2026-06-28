# SentinelFlow Vision

SentinelFlow Vision is a Next.js multi-agent, multimodal enterprise incident-command demo. The live hackathon build now implements real Cerebras inference with `gemma-4-31b` through the Cerebras OpenAI-compatible Chat Completions API.

The app accepts fictional incident text, a Base64 image screenshot, three browser-extracted video key frames, and simulated physical telemetry. Four specialist agents run in parallel, then one Coordinator Agent fuses their real JSON findings into the final incident verdict.

## Project Status

- Current state: live Cerebras-powered analysis pipeline implemented.
- Existing baseline tag: `pre-hackathon-scaffold`.
- Model provider: Cerebras only.
- Inference model: `gemma-4-31b`.
- Demo assets: safe fictional Northstar training material.
- Secrets: `CEREBRAS_API_KEY` is read server-side from `.env.local`; `.env.local` is ignored by Git.

## Live Multimodal Evidence Flow

SentinelFlow Vision accepts:

- Suspicious text from analyst notes or a fictional message.
- Image evidence such as a safe training phishing screenshot.
- Video evidence converted in the browser into exactly three JPEG key frames.
- Simulated physical telemetry for demo-only access-context reasoning.

The live agent bench is:

- **Threat Agent**: Evaluates suspicious intent, phishing indicators, and cyber escalation priority.
- **Vision Evidence Agent**: Inspects screenshot and image evidence.
- **Video Evidence Agent**: Reviews selected video key frames.
- **Physical Risk Agent**: Reasons over simulated facility, access, and physical-event context.
- **Coordinator Agent**: Merges specialist JSON outputs into the incident-command verdict.

All agent outputs use strict JSON-schema structured responses, and the UI labels measured per-call timing as **Live Cerebras response timing**.

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Agent prompts and schemas](docs/AGENT_PROMPTS_AND_SCHEMAS.md)
- [Demo scenario](docs/DEMO_SCENARIO.md)
- [Hackathon build checklist](docs/HACKATHON_BUILD_CHECKLIST.md)
- [Hackathon build log](docs/HACKATHON_BUILD_LOG.md)
- [Live demo runbook](docs/LIVE_DEMO_RUNBOOK.md)
- [Project plan](docs/PROJECT_PLAN.md)

## Safe Demo-Material Notice

All prepared evidence assets are fictional, simulated training/demo material. The phishing screenshot uses only `.invalid` domains and is visibly stamped as not a real login page. The CCTV frames are static SVG illustrations that the browser converts to JPEG data URIs for analysis. The badge telemetry is simulated JSON and is not connected to a real access-control system.

## Local Development

```bash
npm install
npm run dev
```

Open the local URL printed by Next.js. The main live workflow is available at `/analyze`.

## Environment

Create `.env.local` for local development:

```bash
CEREBRAS_API_KEY=your_local_key
```

Do not commit `.env.local`. The server route reads the key from `process.env.CEREBRAS_API_KEY`; client code never receives or renders it.

## Verification

```bash
npm run lint
npm run build
```

For a live demo, start the dev server, open `/analyze`, load the Northstar demo, and run live analysis.

## License

MIT
