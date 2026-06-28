# Demo Scenario: The Northstar Badge Incident

The Northstar Badge Incident is fictional, safe training/demo material for the post-kickoff live build. Every evidence item below is simulated and must be presented as non-production demo content.

## Simulated Evidence

### 1. Suspicious Password-Reset Email

Simulated training/demo material.

- From: `notice@northstar-demo.invalid`
- To: `trainee@northstar-demo.invalid`
- Subject: Password reset request requires review
- Body summary: A fictional security-training message asks the trainee to review a password-reset request. The visible link uses `training-login.northstar-demo.invalid` and is part of the demo only.

This is not a real company impersonation and does not include real credentials, real links, or usable phishing content.

### 2. Safe Training Phishing Screenshot

Simulated training/demo material.

Asset: [public/evidence/northstar-training-phishing.svg](../public/evidence/northstar-training-phishing.svg)

The screenshot is visibly stamped: "SIMULATED SECURITY TRAINING - NOT A REAL LOGIN PAGE." It uses only `.invalid` domains and contains no functioning form action.

### 3. Simulated CCTV / Key-Frame Observations

Simulated training/demo material.

- Frame 01: [public/evidence/video-keyframes/frame-01.svg](../public/evidence/video-keyframes/frame-01.svg) shows a fictional corridor checkpoint at 09:14.
- Frame 02: [public/evidence/video-keyframes/frame-02.svg](../public/evidence/video-keyframes/frame-02.svg) shows a fictional possible tailgating cue at 09:16.
- Frame 03: [public/evidence/video-keyframes/frame-03.svg](../public/evidence/video-keyframes/frame-03.svg) shows a fictional server-room threshold at 09:19.

These are static SVG frames, not a real video file and not extracted from real camera footage.

### 4. Simulated Badge-Access Anomaly

Simulated training/demo material.

Asset: [public/evidence/simulated-badge-telemetry.json](../public/evidence/simulated-badge-telemetry.json)

The fictional badge telemetry contains a denied access attempt at a server-room antechamber after simulated corridor events. It is not connected to a real badge reader, identity system, door controller, or access-control platform.

### 5. Human-Review Decision

Simulated training/demo material.

The presenter should explain that the planned coordinator verdict is advisory only. A human reviewer decides whether the fictional event should be closed as training noise, monitored, or escalated in the live build.

## Presenter Flow After Live Build Is Complete

1. Open `/analyze` and point out that all prepared evidence is static demo material.
2. Show the safe phishing screenshot and the visible training stamp.
3. Show the three simulated CCTV key frames as selected image evidence.
4. Show the simulated badge telemetry and note that it is not a live access-control integration.
5. Run the live build flow only after kickoff work exists: specialist agents in parallel, then the coordinator call.
6. End on the command dashboard with the human-review decision and measured live latency from `time_info`.
