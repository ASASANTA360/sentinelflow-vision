export type RiskLevel = "low" | "medium" | "high" | "critical";

export type AgentId =
  | "threat-agent"
  | "vision-evidence-agent"
  | "video-evidence-agent"
  | "physical-risk-agent";

export type CerebrasTiming = {
  wallClockMs: number;
  cerebrasTimeInfo: Record<string, unknown> | null;
};

export type AgentFinding = {
  agentId: AgentId;
  riskLevel: RiskLevel;
  confidence: number;
  summary: string;
  evidence: string[];
  signals: string[];
  recommendedActions: string[];
  needsHumanReview: boolean;
  timing: CerebrasTiming;
};

export type CoordinatorVerdict = {
  incidentTitle: string;
  riskLevel: RiskLevel;
  confidence: number;
  incidentNarrative: string;
  timeline: string[];
  crossAgentCorrelations: string[];
  recommendedActions: string[];
  escalationLevel: string;
  humanReviewRequired: boolean;
  timing: CerebrasTiming;
};

export type AnalyzeRequestBody = {
  incidentText: string;
  phishingScreenshotDataUri: string;
  videoKeyFrameDataUris: string[];
  physicalTelemetry: unknown;
};

export type AnalyzeResponseBody = {
  verdict: CoordinatorVerdict;
  agents: AgentFinding[];
  model: "gemma-4-31b";
};

const timingSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    wallClockMs: { type: "number" },
    cerebrasTimeInfo: {
      anyOf: [
        { type: "object", additionalProperties: false, properties: {}, required: [] },
        { type: "null" },
      ],
    },
  },
  required: ["wallClockMs", "cerebrasTimeInfo"],
} as const;

export const agentFindingJsonSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    agentId: {
      type: "string",
      enum: [
        "threat-agent",
        "vision-evidence-agent",
        "video-evidence-agent",
        "physical-risk-agent",
      ],
    },
    riskLevel: { type: "string", enum: ["low", "medium", "high", "critical"] },
    confidence: { type: "number", minimum: 0, maximum: 1 },
    summary: { type: "string" },
    evidence: { type: "array", items: { type: "string" } },
    signals: { type: "array", items: { type: "string" } },
    recommendedActions: { type: "array", items: { type: "string" } },
    needsHumanReview: { type: "boolean" },
    timing: timingSchema,
  },
  required: [
    "agentId",
    "riskLevel",
    "confidence",
    "summary",
    "evidence",
    "signals",
    "recommendedActions",
    "needsHumanReview",
    "timing",
  ],
} as const;

export const coordinatorVerdictJsonSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    incidentTitle: { type: "string" },
    riskLevel: { type: "string", enum: ["low", "medium", "high", "critical"] },
    confidence: { type: "number", minimum: 0, maximum: 1 },
    incidentNarrative: { type: "string" },
    timeline: { type: "array", items: { type: "string" } },
    crossAgentCorrelations: { type: "array", items: { type: "string" } },
    recommendedActions: { type: "array", items: { type: "string" } },
    escalationLevel: { type: "string" },
    humanReviewRequired: { type: "boolean" },
    timing: timingSchema,
  },
  required: [
    "incidentTitle",
    "riskLevel",
    "confidence",
    "incidentNarrative",
    "timeline",
    "crossAgentCorrelations",
    "recommendedActions",
    "escalationLevel",
    "humanReviewRequired",
    "timing",
  ],
} as const;

export function isDataImageUri(value: unknown): value is string {
  return typeof value === "string" && /^data:image\/(png|jpeg|jpg|webp);base64,/i.test(value);
}

export function isAgentFinding(value: unknown): value is AgentFinding {
  const finding = value as AgentFinding;
  return (
    typeof finding === "object" &&
    finding !== null &&
    typeof finding.agentId === "string" &&
    ["threat-agent", "vision-evidence-agent", "video-evidence-agent", "physical-risk-agent"].includes(finding.agentId) &&
    ["low", "medium", "high", "critical"].includes(finding.riskLevel) &&
    typeof finding.confidence === "number" &&
    typeof finding.summary === "string" &&
    Array.isArray(finding.evidence) &&
    Array.isArray(finding.signals) &&
    Array.isArray(finding.recommendedActions) &&
    typeof finding.needsHumanReview === "boolean" &&
    typeof finding.timing === "object" &&
    finding.timing !== null
  );
}

export function isCoordinatorVerdict(value: unknown): value is CoordinatorVerdict {
  const verdict = value as CoordinatorVerdict;
  return (
    typeof verdict === "object" &&
    verdict !== null &&
    typeof verdict.incidentTitle === "string" &&
    ["low", "medium", "high", "critical"].includes(verdict.riskLevel) &&
    typeof verdict.confidence === "number" &&
    typeof verdict.incidentNarrative === "string" &&
    Array.isArray(verdict.timeline) &&
    Array.isArray(verdict.crossAgentCorrelations) &&
    Array.isArray(verdict.recommendedActions) &&
    typeof verdict.escalationLevel === "string" &&
    typeof verdict.humanReviewRequired === "boolean" &&
    typeof verdict.timing === "object" &&
    verdict.timing !== null
  );
}
