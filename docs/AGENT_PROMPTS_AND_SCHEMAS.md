# Agent Prompts and Schemas

These are prepared prompts and schemas only. They are not executed before kickoff and are not wired to API routes, model calls, orchestration, or inference code in this repository.

## Intended Live Approach

During the live hackathon build, the intended approach is parallel specialist calls followed by one coordinator call:

1. Call Threat Agent, Vision Evidence Agent, Video Evidence Agent, and Physical Risk Agent in parallel.
2. Require strict structured outputs from each specialist.
3. Pass those structured findings into one Coordinator Agent call.
4. Render the coordinator verdict with real `time_info` latency values from the live implementation.
5. Fall back to human review if any specialist fails, times out, or returns invalid structure.

## Planned Specialist Roles

### Threat Agent

- Role: Evaluate suspicious text for fictional phishing, social-engineering, urgency, sender mismatch, and escalation cues.
- Inputs: Analyst notes, suspicious email text, visible sender and domain metadata.
- Guardrails: Treat all demo evidence as simulated. Do not invent facts, credentials, recipients, or external enrichment. Do not produce operational phishing instructions.
- Output expectations: One strict common agent finding with cited text signals, confidence, and human-review need.

### Vision Evidence Agent

- Role: Inspect image evidence such as screenshots for visible training labels, domain cues, disabled forms, suspicious visual patterns, and safety markings.
- Inputs: Base64 `image_url` evidence during the live build, plus brief analyst context.
- Guardrails: Do not identify real people. Do not infer hidden page behavior. Only report visible evidence.
- Output expectations: One strict common agent finding with visual evidence references and recommended review steps.

### Video Evidence Agent

- Role: Interpret selected video key frames as image evidence after the live build extracts frames.
- Inputs: Selected key-frame images and timestamps.
- Guardrails: This agent does not process raw video in the scaffold. Do not infer continuous motion beyond the selected frames. Mark uncertainty clearly.
- Output expectations: One strict common agent finding summarizing observed frame-to-frame cues.

### Physical Risk Agent

- Role: Evaluate simulated physical telemetry for access anomalies and timing relationships to the other evidence.
- Inputs: Simulated badge telemetry JSON and facility context supplied in the demo.
- Guardrails: Treat telemetry as fictional demo data, not a live access-control source. Do not claim real building integration.
- Output expectations: One strict common agent finding with telemetry signals and human-review recommendations.

### Coordinator Agent

- Role: Merge all specialist findings into a single incident-command verdict.
- Inputs: Strict outputs from specialist agents, analyst notes, and timing metadata from the live implementation.
- Guardrails: Preserve uncertainty, do not overstate causality, and require human review for escalation. Do not fabricate missing agent outputs.
- Output expectations: One strict coordinator verdict with narrative, timeline, correlations, actions, escalation level, and review requirement.

## Common Agent Finding JSON Schema

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "CommonAgentFinding",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "agentId",
    "riskLevel",
    "confidence",
    "summary",
    "evidence",
    "signals",
    "recommendedActions",
    "needsHumanReview"
  ],
  "properties": {
    "agentId": {
      "type": "string",
      "enum": [
        "threat-agent",
        "vision-evidence-agent",
        "video-evidence-agent",
        "physical-risk-agent"
      ]
    },
    "riskLevel": {
      "type": "string",
      "enum": ["low", "medium", "high", "critical", "unknown"]
    },
    "confidence": {
      "type": "number",
      "minimum": 0,
      "maximum": 1
    },
    "summary": {
      "type": "string",
      "minLength": 1
    },
    "evidence": {
      "type": "array",
      "items": {
        "type": "string",
        "minLength": 1
      }
    },
    "signals": {
      "type": "array",
      "items": {
        "type": "string",
        "minLength": 1
      }
    },
    "recommendedActions": {
      "type": "array",
      "items": {
        "type": "string",
        "minLength": 1
      }
    },
    "needsHumanReview": {
      "type": "boolean"
    }
  }
}
```

## Coordinator Verdict JSON Schema

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "CoordinatorVerdict",
  "type": "object",
  "additionalProperties": false,
  "required": [
    "incidentTitle",
    "riskLevel",
    "confidence",
    "incidentNarrative",
    "timeline",
    "crossAgentCorrelations",
    "recommendedActions",
    "escalationLevel",
    "humanReviewRequired"
  ],
  "properties": {
    "incidentTitle": {
      "type": "string",
      "minLength": 1
    },
    "riskLevel": {
      "type": "string",
      "enum": ["low", "medium", "high", "critical", "unknown"]
    },
    "confidence": {
      "type": "number",
      "minimum": 0,
      "maximum": 1
    },
    "incidentNarrative": {
      "type": "string",
      "minLength": 1
    },
    "timeline": {
      "type": "array",
      "items": {
        "type": "string",
        "minLength": 1
      }
    },
    "crossAgentCorrelations": {
      "type": "array",
      "items": {
        "type": "string",
        "minLength": 1
      }
    },
    "recommendedActions": {
      "type": "array",
      "items": {
        "type": "string",
        "minLength": 1
      }
    },
    "escalationLevel": {
      "type": "string",
      "enum": ["monitor", "review", "escalate", "urgent-review"]
    },
    "humanReviewRequired": {
      "type": "boolean"
    }
  }
}
```
