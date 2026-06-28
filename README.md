# SentinelFlow Vision

SentinelFlow Vision is a pre-hackathon scaffold for a premium, multi-agent, multimodal enterprise incident-command platform. The primary hackathon model will be `gemma-4-31b` through the Cerebras Inference API.

This repository currently contains only allowed boilerplate, static UI shells, documentation, and safe placeholders. It does not include real Cerebras calls, real multi-agent orchestration, real image or video analysis, risk scoring logic, inference API routes, fabricated findings, or deployment configuration.

## Planned Agents

- **Threat Agent**: Will evaluate suspicious intent, phishing indicators, and cyber escalation priority.
- **Vision Evidence Agent**: Will inspect image evidence such as screenshots and extracted frames.
- **Video Evidence Agent**: Will convert video evidence into key frames for image-input analysis.
- **Physical Risk Agent**: Will reason over facility, access, and physical-event context.
- **Coordinator Agent**: Will merge agent outputs into a structured incident-command view.

Video evidence will be converted into key frames, and those frames will be analyzed as image inputs alongside text evidence and physical-event data during the hackathon build.

## Hackathon Build Boundary

Real inference, orchestration, strict JSON outputs, latency metrics, and functional workflows will be implemented during the hackathon. All prepared UI data is labeled: **Demo shell — analysis starts during hackathon.**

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
public/evidence/
public/video/
src/app/
src/app/api/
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
