# SentinelFlow Vision Project Plan

This plan keeps the repository in a compliant pre-hackathon state while identifying the live build path.

## Phase 1: Repository and Boilerplate

- Create the Next.js TypeScript application with Tailwind CSS, App Router, `src/`, and npm.
- Add MIT license, `.gitignore`, `.env.example`, documentation, and safe placeholder folders.
- Keep all prepared data labeled as: **Demo shell — analysis starts during hackathon.**

## Phase 2: Premium Dashboard UI

- Build a dark security-command visual system.
- Add static navigation, overview, analysis, command center, and about pages.
- Keep dashboard widgets as empty states only until kickoff.

## Phase 3: Phishing Screenshot and Video Evidence Flow

- During the hackathon, connect screenshot upload and evidence intake.
- Convert video evidence into key frames.
- Analyze key frames as image inputs alongside text and physical-event data.
- Avoid precomputed or fabricated analysis in the scaffold.

## Phase 4: Multi-Agent Orchestration APIs

- During the hackathon, implement agent contracts and request routing.
- Add parallel agent calls for Threat, Vision Evidence, Video Evidence, and Physical Risk agents.
- Add Coordinator Agent synthesis after individual agent outputs exist.

## Phase 5: Cerebras and Gemma 4 Integration

- During the hackathon, create the Cerebras client using `CEREBRAS_API_KEY`.
- Use `gemma-4-31b` as the primary model target.
- Add Base64 `image_url` inputs, `reasoning_effort`, structured output, and `time_info` latency display.

## Phase 6: Testing, README, Demo Script, and Deployment

- Add focused tests for client boundaries, agent contracts, UI states, and coordinator behavior.
- Update README with real setup instructions after implementation exists.
- Prepare a demo script based on actual working flows.
- Deploy only after the functional build is complete and reviewed.
