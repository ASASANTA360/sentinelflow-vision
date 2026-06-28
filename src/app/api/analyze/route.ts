import { NextResponse } from "next/server";
import {
  agentFindingJsonSchema,
  coordinatorVerdictJsonSchema,
  isAgentFinding,
  isCoordinatorVerdict,
  isDataImageUri,
  type AgentFinding,
  type AgentId,
  type AnalyzeRequestBody,
} from "@/lib/analysis-schemas";
import {
  CEREBRAS_MODEL,
  CerebrasClientError,
  createStructuredChatCompletion,
  type CerebrasMessage,
} from "@/lib/cerebras-client";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 12 * 1024 * 1024;

function jsonError(category: string, message: string, status: number) {
  return NextResponse.json({ error: { category, message } }, { status });
}

function buildTextPart(text: string) {
  return { type: "text" as const, text };
}

function buildImagePart(dataUri: string) {
  return { type: "image_url" as const, image_url: { url: dataUri } };
}

function assertAnalyzeBody(value: unknown): AnalyzeRequestBody {
  const body = value as AnalyzeRequestBody;
  const size = new TextEncoder().encode(JSON.stringify(value)).length;

  if (size > MAX_BODY_BYTES) {
    throw new Error("excessive_input_size");
  }

  if (
    typeof body !== "object" ||
    body === null ||
    typeof body.incidentText !== "string" ||
    body.incidentText.trim().length < 10 ||
    !isDataImageUri(body.phishingScreenshotDataUri) ||
    !Array.isArray(body.videoKeyFrameDataUris) ||
    body.videoKeyFrameDataUris.length < 1 ||
    body.videoKeyFrameDataUris.length > 3 ||
    !body.videoKeyFrameDataUris.every(isDataImageUri) ||
    typeof body.physicalTelemetry !== "object" ||
    body.physicalTelemetry === null
  ) {
    throw new Error("invalid_request");
  }

  return body;
}

function withRealTiming<T extends { timing: AgentFinding["timing"] }>(
  data: T,
  timing: AgentFinding["timing"],
): T {
  return { ...data, timing };
}

async function runSpecialist({
  agentId,
  system,
  userContent,
}: {
  agentId: AgentId;
  system: string;
  userContent: CerebrasMessage["content"];
}) {
  const result = await createStructuredChatCompletion<AgentFinding>({
    schemaName: `${agentId.replaceAll("-", "_")}_finding`,
    jsonSchema: agentFindingJsonSchema,
    validate: isAgentFinding,
    reasoningEffort: "none",
    messages: [
      {
        role: "system",
        content: `${system}

Return only a JSON object matching the required schema. Set agentId exactly to "${agentId}". Use evidence from the provided fictional training/demo material only. Do not invent observations that are not supported by the inputs. Set timing.wallClockMs to 0 and timing.cerebrasTimeInfo to null; the server will replace timing with measured live Cerebras response timing.`,
      },
      { role: "user", content: userContent },
    ],
  });

  return withRealTiming(result.data, result.timing);
}

export async function POST(request: Request) {
  let body: AnalyzeRequestBody;

  try {
    body = assertAnalyzeBody(await request.json());
  } catch (error) {
    const message = error instanceof Error && error.message === "excessive_input_size"
      ? "The submitted evidence is too large. Use smaller images or fewer frames."
      : "The analysis request is missing required fields or contains unsupported evidence.";
    const category = error instanceof Error && error.message === "excessive_input_size"
      ? "excessive_input_size"
      : "invalid_request";
    return jsonError(category, message, 400);
  }

  const telemetryJson = JSON.stringify(body.physicalTelemetry, null, 2);

  try {
    const [threat, vision, video, physical] = await Promise.all([
      runSpecialist({
        agentId: "threat-agent",
        system:
          "You are SentinelFlow Vision's Threat Agent. Analyze incident text for social-engineering, phishing, urgency, credential-harvest, impersonation, and cyber escalation indicators.",
        userContent: [
          buildTextPart(`Incident text:\n${body.incidentText}`),
          buildTextPart(`Simulated physical telemetry context:\n${telemetryJson}`),
        ],
      }),
      runSpecialist({
        agentId: "vision-evidence-agent",
        system:
          "You are SentinelFlow Vision's Vision Evidence Agent. Analyze the phishing screenshot or image evidence for visual indicators, brand misuse, suspicious forms, domain clues, and safety-relevant artifacts.",
        userContent: [
          buildTextPart("Analyze this fictional training phishing screenshot. Treat it as safe demo evidence."),
          buildImagePart(body.phishingScreenshotDataUri),
        ],
      }),
      runSpecialist({
        agentId: "video-evidence-agent",
        system:
          "You are SentinelFlow Vision's Video Evidence Agent. Analyze selected key frames for physical-security context, sequence clues, and whether the frames support or weaken the incident hypothesis.",
        userContent: [
          buildTextPart("Analyze these 1 to 3 JPEG key frames extracted from safe demo video evidence."),
          ...body.videoKeyFrameDataUris.flatMap((frame, index) => [
            buildTextPart(`Key frame ${index + 1}`),
            buildImagePart(frame),
          ]),
        ],
      }),
      runSpecialist({
        agentId: "physical-risk-agent",
        system:
          "You are SentinelFlow Vision's Physical Risk Agent. Analyze simulated badge, device, door, and facility telemetry. This is demo-only training data, not a real access-control integration.",
        userContent: `Incident text:\n${body.incidentText}\n\nSimulated telemetry JSON:\n${telemetryJson}`,
      }),
    ]);

    const specialistFindings = [threat, vision, video, physical];

    const coordinator = await createStructuredChatCompletion({
      schemaName: "coordinator_verdict",
      jsonSchema: coordinatorVerdictJsonSchema,
      validate: isCoordinatorVerdict,
      messages: [
        {
          role: "system",
          content:
            "You are SentinelFlow Vision's Coordinator Agent. Fuse the real specialist JSON findings into one incident-command verdict. Return only JSON matching the schema. Base conclusions only on the specialist findings and supplied incident context. Set timing.wallClockMs to 0 and timing.cerebrasTimeInfo to null; the server will replace timing.",
        },
        {
          role: "user",
          content: `Incident text:\n${body.incidentText}\n\nSpecialist findings JSON:\n${JSON.stringify(
            specialistFindings,
            null,
            2,
          )}\n\nSimulated physical telemetry JSON:\n${telemetryJson}`,
        },
      ],
    });

    return NextResponse.json({
      model: CEREBRAS_MODEL,
      agents: specialistFindings,
      verdict: withRealTiming(coordinator.data, coordinator.timing),
    });
  } catch (error) {
    if (error instanceof CerebrasClientError) {
      return jsonError(error.category, error.message, error.status);
    }

    return jsonError("failed_request", "Live analysis failed before a structured verdict was produced.", 500);
  }
}
