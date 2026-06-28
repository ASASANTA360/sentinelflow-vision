import "server-only";

export const CEREBRAS_MODEL = "gemma-4-31b" as const;

type CerebrasContentPart =
  | { type: "text"; text: string }
  | { type: "image_url"; image_url: { url: string } };

export type CerebrasMessage = {
  role: "system" | "user" | "assistant";
  content: string | CerebrasContentPart[];
};

type ChatCompletionResponse = {
  choices?: Array<{
    message?: {
      content?: string;
    };
  }>;
  time_info?: Record<string, unknown>;
  error?: {
    message?: string;
    type?: string;
    code?: string;
  };
};

export type CerebrasStructuredResult<T> = {
  data: T;
  timing: {
    wallClockMs: number;
    cerebrasTimeInfo: Record<string, unknown> | null;
  };
};

export class CerebrasClientError extends Error {
  constructor(
    message: string,
    public readonly category:
      | "missing_api_key"
      | "provider_error"
      | "model_access_failure"
      | "connectivity_failure"
      | "invalid_json"
      | "invalid_schema",
    public readonly status = 500,
  ) {
    super(message);
  }
}

export async function createStructuredChatCompletion<T>({
  messages,
  jsonSchema,
  schemaName,
  validate,
  reasoningEffort,
}: {
  messages: CerebrasMessage[];
  jsonSchema: object;
  schemaName: string;
  validate: (value: unknown) => value is T;
  reasoningEffort?: "none";
}): Promise<CerebrasStructuredResult<T>> {
  const apiKey = process.env.CEREBRAS_API_KEY;

  if (!apiKey) {
    throw new CerebrasClientError(
      "CEREBRAS_API_KEY is not configured on the server.",
      "missing_api_key",
      503,
    );
  }

  const body: Record<string, unknown> = {
    model: CEREBRAS_MODEL,
    messages,
    temperature: 0.2,
    response_format: {
      type: "json_schema",
      json_schema: {
        name: schemaName,
        strict: true,
        schema: jsonSchema,
      },
    },
  };

  if (reasoningEffort) {
    body.reasoning_effort = reasoningEffort;
  }

  const started = performance.now();
  let response: Response;

  try {
    response = await fetch("https://api.cerebras.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });
  } catch {
    throw new CerebrasClientError(
      "Cerebras request could not reach the provider endpoint.",
      "connectivity_failure",
      502,
    );
  }

  const wallClockMs = Math.round(performance.now() - started);
  const payload = (await response.json().catch(() => null)) as ChatCompletionResponse | null;

  if (!response.ok) {
    const category =
      response.status === 401 || response.status === 403 || response.status === 404
        ? "model_access_failure"
        : "provider_error";
    throw new CerebrasClientError(
      `Cerebras request failed with status ${response.status}.`,
      category,
      response.status,
    );
  }

  const content = payload?.choices?.[0]?.message?.content;

  if (!content) {
    throw new CerebrasClientError("Cerebras returned an empty structured response.", "invalid_json", 502);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(content);
  } catch {
    throw new CerebrasClientError("Cerebras returned non-JSON content.", "invalid_json", 502);
  }

  if (!validate(parsed)) {
    throw new CerebrasClientError("Cerebras response did not match the required schema.", "invalid_schema", 502);
  }

  return {
    data: parsed,
    timing: {
      wallClockMs,
      cerebrasTimeInfo: payload?.time_info ?? null,
    },
  };
}
