# SentinelFlow Vision

SentinelFlow Vision is a pre-hackathon scaffold for a premium, multi-agent, multimodal enterprise incident-command platform. The planned live build will use `gemma-4-31b` through the Cerebras Inference API after kickoff.

The current repository contains only a static Next.js UI shell, documentation, and safe simulated demo assets. It does not include Cerebras calls, model inference, agent orchestration, API routes, upload processing, video-frame extraction, risk scoring, latency measurements, generated findings, deployment, or secrets.

## Project Status

- Current state: static pre-hackathon scaffold.
- Existing baseline tag: `pre-hackathon-scaffold`.
- Current assets: safe documentation, architecture preview, and simulated evidence files.
- Future hackathon work: real inference flow, strict outputs, live timing, specialist agents, coordinator pass, and error handling.

## Planned Multimodal Evidence Flow

SentinelFlow Vision is planned to accept several evidence lanes during the live build:

- Suspicious text from analyst notes or a fictional email.
- Image evidence such as a safe training phishing screenshot.
- Video evidence converted into selected key frames, then sent as image evidence.
- Simulated physical telemetry for demo-only access-context reasoning.

The planned agent bench is:

- **Threat Agent**: Will evaluate suspicious intent, phishing indicators, and cyber escalation priority.
- **Vision Evidence Agent**: Will inspect image evidence such as screenshots and extracted frames.
- **Video Evidence Agent**: Will convert video evidence into selected key frames for image-input analysis.
- **Physical Risk Agent**: Will reason over simulated facility, access, and physical-event context.
- **Coordinator Agent**: Will merge agent outputs into a structured incident-command view.

## Architecture Preview

The planned architecture is documented as a static SVG:

- [Architecture SVG](public/architecture/sentinelflow-vision-planned-architecture.svg)
- [Architecture notes](docs/ARCHITECTURE.md)

The diagram labels the planned Cerebras `gemma-4-31b` parallel agent layer as "Implemented during hackathon."

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Agent prompts and schemas](docs/AGENT_PROMPTS_AND_SCHEMAS.md)
- [Demo scenario](docs/DEMO_SCENARIO.md)
- [Hackathon build checklist](docs/HACKATHON_BUILD_CHECKLIST.md)
- [Project plan](docs/PROJECT_PLAN.md)
- [Hackathon build log](docs/HACKATHON_BUILD_LOG.md)

## Safe Demo-Material Notice

All prepared evidence assets are fictional, simulated training/demo material. The phishing screenshot uses only `.invalid` domains and is visibly stamped as not a real login page. The CCTV frames are static SVG illustrations. The badge telemetry is simulated JSON and is not connected to a real access-control system.

## Hackathon Build Boundary

Real inference, orchestration, strict JSON outputs, latency metrics, and functional workflows will be implemented during the hackathon. All prepared UI data is labeled: **Demo shell - analysis starts during hackathon.**

## Live Build Checklist

- [ ] Cerebras client
- [ ] `image_url` Base64 input
- [ ] `reasoning_effort`
- [ ] Structured output
- [ ] `time_info` latency display
- [ ] Parallel agent calls
- [ ] Coordinator
- [ ] Tests
- [ ] Demo script
- [ ] Deployment

## Local Development

```bash
npm install
npm run dev
```

Open the local URL printed by Next.js. The available pages are:

- `/`
- `/analyze`
- `/command-center`
- `/about`

## Project Structure

```text
docs/
public/architecture/
public/evidence/
src/app/
src/components/
src/lib/
src/types/
```

## Environment

Copy `.env.example` only when you are ready to add local secrets during the hackathon. The scaffold includes the variable name but no value:

```bash
CEREBRAS_API_KEY=
```

## License

MIT
