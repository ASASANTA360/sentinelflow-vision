# SentinelFlow Vision Architecture

SentinelFlow Vision is currently a pre-hackathon scaffold: a static Next.js command UI, documentation, and safe demo evidence assets. The live hackathon build is planned to connect Cerebras `gemma-4-31b` calls, parallel specialist agents, a coordinator pass, structured outputs, and measured latency.

Architecture SVG: [public/architecture/sentinelflow-vision-planned-architecture.svg](../public/architecture/sentinelflow-vision-planned-architecture.svg)

## Planned Flow

1. An analyst or security operator opens the SentinelFlow Vision command UI.
2. Evidence inputs are prepared as suspicious text, a phishing screenshot, selected video key frames, and simulated physical telemetry.
3. During the hackathon build, the UI will send evidence to a planned Cerebras `gemma-4-31b` parallel agent layer.
4. Threat, Vision Evidence, Video Evidence, and Physical Risk agents will return strict structured findings.
5. The Coordinator Agent will combine those findings into an incident-command verdict.
6. The incident command dashboard will keep a human-review action in the loop before escalation.

Video evidence will be converted into selected key frames during the live hackathon build. Those key frames will be sent as image evidence; this scaffold does not include video upload handling, video decoding, frame extraction, or model calls.

Physical telemetry is simulated demo data only. It is not a real access-control integration and does not connect to badge readers, doors, identity systems, or facility systems.

## Mermaid Source

```mermaid
flowchart LR
  operator["Analyst / Security Operator"]
  inputs["Evidence inputs<br/>Suspicious text<br/>Phishing screenshot<br/>Video key frames<br/>Simulated physical telemetry"]
  ui["SentinelFlow Vision<br/>Next.js Command UI"]

  subgraph cerebras["Planned Cerebras gemma-4-31b parallel agent layer<br/>Implemented during hackathon."]
    threat["Threat Agent"]
    vision["Vision Evidence Agent"]
    video["Video Evidence Agent"]
    physical["Physical Risk Agent"]
    coordinator["Coordinator Agent"]
  end

  dashboard["Incident command dashboard<br/>Human-review action"]

  operator --> ui
  inputs --> ui
  ui --> cerebras
  threat --> coordinator
  vision --> coordinator
  video --> coordinator
  physical --> coordinator
  coordinator --> dashboard
  dashboard --> operator
```

## Current Boundary

The repository does not implement Cerebras API calls, model inference, agent orchestration, API routes, upload processing, video-frame extraction, risk scoring, latency measurements, generated findings, deployment, or secrets.
