"use client";

import { useMemo, useState } from "react";
import { PageShell } from "@/components/PageShell";
import type { AgentFinding, AnalyzeResponseBody } from "@/lib/analysis-schemas";

type AgentRunState = "idle" | "running" | "complete";

const northstarIncidentText = `Fictional Northstar training scenario: an analyst received a message claiming a badge profile must be revalidated before an engineering release review. The message links to a northstar-demo.invalid page and asks the trainee to enter credentials. Around the same simulated time window, badge telemetry shows normal lobby access, engineering corridor access, and a denied server-room antechamber attempt.`;

const agentLabels: Record<AgentFinding["agentId"] | "coordinator", string> = {
  "threat-agent": "Threat Agent",
  "vision-evidence-agent": "Vision Evidence Agent",
  "video-evidence-agent": "Video Evidence Agent",
  "physical-risk-agent": "Physical Risk Agent",
  coordinator: "Coordinator",
};

function readFileAsDataUri(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("unsupported_file"));
    reader.readAsDataURL(file);
  });
}

function imageToJpegDataUri(src: string, maxWidth = 1280): Promise<string> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => {
      const scale = Math.min(1, maxWidth / image.naturalWidth);
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      const context = canvas.getContext("2d");

      if (!context) {
        reject(new Error("unsupported_file"));
        return;
      }

      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL("image/jpeg", 0.82));
    };
    image.onerror = () => reject(new Error("unsupported_file"));
    image.src = src;
  });
}

async function publicAssetToJpegDataUri(path: string) {
  const response = await fetch(path);

  if (!response.ok) {
    throw new Error("failed_request");
  }

  const blob = await response.blob();
  const url = URL.createObjectURL(blob);

  try {
    return await imageToJpegDataUri(url);
  } finally {
    URL.revokeObjectURL(url);
  }
}

function seekVideo(video: HTMLVideoElement, time: number) {
  return new Promise<void>((resolve, reject) => {
    const cleanup = () => {
      video.removeEventListener("seeked", onSeeked);
      video.removeEventListener("error", onError);
    };
    const onSeeked = () => {
      cleanup();
      resolve();
    };
    const onError = () => {
      cleanup();
      reject(new Error("unsupported_file"));
    };

    video.addEventListener("seeked", onSeeked);
    video.addEventListener("error", onError);
    video.currentTime = time;
  });
}

async function extractThreeVideoFrames(file: File): Promise<string[]> {
  if (!file.type.startsWith("video/")) {
    throw new Error("unsupported_file");
  }

  if (file.size > 90 * 1024 * 1024) {
    throw new Error("excessive_input_size");
  }

  const video = document.createElement("video");
  const url = URL.createObjectURL(file);
  video.src = url;
  video.muted = true;
  video.preload = "metadata";

  try {
    await new Promise<void>((resolve, reject) => {
      video.onloadedmetadata = () => resolve();
      video.onerror = () => reject(new Error("unsupported_file"));
    });

    if (!Number.isFinite(video.duration) || video.duration <= 0) {
      throw new Error("unsupported_file");
    }

    const canvas = document.createElement("canvas");
    const width = Math.min(1280, video.videoWidth || 1280);
    const height = Math.round(width / ((video.videoWidth || 16) / (video.videoHeight || 9)));
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d");

    if (!context) {
      throw new Error("unsupported_file");
    }

    const times = [0.15, 0.5, 0.85].map((position) => Math.min(video.duration - 0.05, video.duration * position));
    const frames: string[] = [];

    for (const time of times) {
      await seekVideo(video, Math.max(0, time));
      context.drawImage(video, 0, 0, width, height);
      frames.push(canvas.toDataURL("image/jpeg", 0.78));
    }

    return frames;
  } finally {
    URL.revokeObjectURL(url);
  }
}

function classForRisk(risk: string) {
  if (risk === "critical") return "border-red-300/40 bg-red-500/10 text-red-100";
  if (risk === "high") return "border-orange-300/40 bg-orange-500/10 text-orange-100";
  if (risk === "medium") return "border-amber-300/40 bg-amber-500/10 text-amber-100";
  return "border-emerald-300/40 bg-emerald-500/10 text-emerald-100";
}

function TimingBlock({ finding }: { finding: { timing: AgentFinding["timing"] } }) {
  return (
    <div className="rounded border border-white/10 bg-slate-950/55 p-3">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-100">
        Live Cerebras response timing
      </p>
      <p className="mt-2 text-sm text-white">{finding.timing.wallClockMs} ms wall clock</p>
      <pre className="mt-2 max-h-36 overflow-auto text-xs leading-5 text-slate-300">
        {JSON.stringify(finding.timing.cerebrasTimeInfo ?? { available: false }, null, 2)}
      </pre>
    </div>
  );
}

export default function AnalyzePage() {
  const [incidentText, setIncidentText] = useState("");
  const [screenshotDataUri, setScreenshotDataUri] = useState("");
  const [videoFrames, setVideoFrames] = useState<string[]>([]);
  const [telemetry, setTelemetry] = useState<unknown>(null);
  const [error, setError] = useState("");
  const [result, setResult] = useState<AnalyzeResponseBody | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [coordinatorRunning, setCoordinatorRunning] = useState(false);

  const agentState: AgentRunState = isRunning ? "running" : result ? "complete" : "idle";
  const coordinatorState: AgentRunState = coordinatorRunning ? "running" : result ? "complete" : "idle";
  const telemetryText = useMemo(() => JSON.stringify(telemetry, null, 2), [telemetry]);

  async function handleScreenshotFile(file: File) {
    setError("");

    if (!file.type.startsWith("image/")) {
      setError("Unsupported file. Upload a PNG, JPEG, WebP, or safe demo image.");
      return;
    }

    if (file.size > 8 * 1024 * 1024) {
      setError("Excessive input size. Use an image under 8 MB.");
      return;
    }

    try {
      setScreenshotDataUri(await imageToJpegDataUri(await readFileAsDataUri(file)));
      setResult(null);
    } catch {
      setError("Unsupported file. The image could not be prepared for analysis.");
    }
  }

  async function handleVideoFile(file: File) {
    setError("");

    try {
      setVideoFrames(await extractThreeVideoFrames(file));
      setResult(null);
    } catch (caught) {
      const category = caught instanceof Error ? caught.message : "unsupported_file";
      setError(
        category === "excessive_input_size"
          ? "Excessive input size. Use a video under 90 MB."
          : "Unsupported file. The browser could not extract JPEG key frames from this video.",
      );
    }
  }

  async function loadNorthstarDemo() {
    setError("");
    setResult(null);

    try {
      const [screenshot, frameOne, frameTwo, frameThree, telemetryResponse] = await Promise.all([
        publicAssetToJpegDataUri("/evidence/northstar-training-phishing.svg"),
        publicAssetToJpegDataUri("/evidence/video-keyframes/frame-01.svg"),
        publicAssetToJpegDataUri("/evidence/video-keyframes/frame-02.svg"),
        publicAssetToJpegDataUri("/evidence/video-keyframes/frame-03.svg"),
        fetch("/evidence/simulated-badge-telemetry.json"),
      ]);

      setIncidentText(northstarIncidentText);
      setScreenshotDataUri(screenshot);
      setVideoFrames([frameOne, frameTwo, frameThree]);
      setTelemetry(await telemetryResponse.json());
    } catch {
      setError("Failed to load the Northstar demo assets.");
    }
  }

  async function runAnalysis() {
    setError("");
    setResult(null);

    if (!incidentText.trim() || !screenshotDataUri || videoFrames.length !== 3 || !telemetry) {
      setError("Complete the incident text, screenshot, exactly three video key frames, and simulated telemetry first.");
      return;
    }

    setIsRunning(true);
    setCoordinatorRunning(false);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          incidentText,
          phishingScreenshotDataUri: screenshotDataUri,
          videoKeyFrameDataUris: videoFrames,
          physicalTelemetry: telemetry,
        }),
      });

      setIsRunning(false);
      setCoordinatorRunning(true);
      const payload = await response.json();

      if (!response.ok) {
        const category = payload?.error?.category ?? "failed_request";
        setError(`Live analysis failed: ${category}. ${payload?.error?.message ?? ""}`.trim());
        return;
      }

      setResult(payload);
    } catch {
      setError("Live analysis failed: failed_request. Check the local server and try again.");
    } finally {
      setIsRunning(false);
      setCoordinatorRunning(false);
    }
  }

  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-5 py-10">
        <div className="mb-7 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-100">
              Live Cerebras gemma-4-31b analysis
            </p>
            <h1 className="mt-3 text-4xl font-semibold text-white">SentinelFlow Vision analyze</h1>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-400">
              Run real specialist agents and a Coordinator against fictional demo evidence. Physical telemetry is simulated training/demo data.
            </p>
          </div>
          <button
            onClick={loadNorthstarDemo}
            className="rounded border border-cyan-300/30 bg-cyan-300/10 px-4 py-3 text-sm font-semibold text-cyan-50 hover:bg-cyan-300/16"
          >
            Load Northstar Demo
          </button>
        </div>

        {error ? (
          <div className="mb-6 rounded border border-red-300/30 bg-red-500/10 p-4 text-sm text-red-100">{error}</div>
        ) : null}

        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <section className="premium-card rounded-lg p-5">
            <h2 className="text-lg font-semibold text-white">Evidence intake</h2>
            <label className="mt-5 block text-sm font-semibold text-slate-200" htmlFor="incident-text">
              Incident text
            </label>
            <textarea
              id="incident-text"
              value={incidentText}
              onChange={(event) => {
                setIncidentText(event.target.value);
                setResult(null);
              }}
              className="mt-2 min-h-36 w-full rounded border border-white/10 bg-slate-950/80 p-3 text-sm leading-6 text-white outline-none focus:border-cyan-300/50"
              placeholder="Paste analyst notes or fictional message text..."
            />

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <label className="rounded border border-dashed border-white/20 bg-white/[0.03] p-4">
                <span className="text-sm font-semibold text-white">Phishing screenshot</span>
                <span className="mt-1 block text-xs text-slate-400">PNG, JPEG, or WebP. Converted to Base64 JPEG.</span>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  className="mt-4 block w-full text-xs text-slate-300 file:mr-3 file:rounded file:border-0 file:bg-cyan-300/15 file:px-3 file:py-2 file:text-cyan-50"
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    if (file) void handleScreenshotFile(file);
                  }}
                />
              </label>
              <label className="rounded border border-dashed border-white/20 bg-white/[0.03] p-4">
                <span className="text-sm font-semibold text-white">Video upload</span>
                <span className="mt-1 block text-xs text-slate-400">Extracts exactly three JPEG key frames in this browser.</span>
                <input
                  type="file"
                  accept="video/*"
                  className="mt-4 block w-full text-xs text-slate-300 file:mr-3 file:rounded file:border-0 file:bg-cyan-300/15 file:px-3 file:py-2 file:text-cyan-50"
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    if (file) void handleVideoFile(file);
                  }}
                />
              </label>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <PreviewImage title="Screenshot preview" src={screenshotDataUri} />
              <div className="rounded border border-white/10 bg-slate-950/50 p-3">
                <p className="text-sm font-semibold text-white">Video key-frame previews</p>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {videoFrames.map((frame, index) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={frame.slice(0, 40) + index}
                      src={frame}
                      alt={`Extracted key frame ${index + 1}`}
                      className="aspect-video w-full rounded border border-white/10 object-cover"
                    />
                  ))}
                  {Array.from({ length: Math.max(0, 3 - videoFrames.length) }).map((_, index) => (
                    <div key={index} className="aspect-video rounded border border-white/10 bg-white/[0.04]" />
                  ))}
                </div>
              </div>
            </div>
          </section>

          <aside className="premium-card rounded-lg p-5">
            <h2 className="text-lg font-semibold text-white">Simulated physical telemetry</h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Physical telemetry is simulated training/demo data and is not connected to any live facility system.
            </p>
            <textarea
              value={telemetryText}
              onChange={(event) => {
                try {
                  setTelemetry(JSON.parse(event.target.value));
                  setError("");
                  setResult(null);
                } catch {
                  setError("Invalid JSON in simulated telemetry.");
                }
              }}
              className="mt-4 h-80 w-full rounded border border-white/10 bg-slate-950/80 p-3 font-mono text-xs leading-5 text-slate-200 outline-none focus:border-cyan-300/50"
              placeholder="Load Northstar Demo or paste simulated telemetry JSON."
            />
            <button
              onClick={runAnalysis}
              disabled={isRunning || coordinatorRunning}
              className="mt-4 w-full rounded border border-emerald-300/35 bg-emerald-400/14 px-4 py-3 text-sm font-semibold text-emerald-50 hover:bg-emerald-400/20 disabled:cursor-not-allowed disabled:opacity-55"
            >
              {isRunning || coordinatorRunning ? "Running live analysis..." : "Run Live Analysis"}
            </button>
          </aside>
        </div>

        <section className="premium-card mt-6 rounded-lg p-5">
          <h2 className="text-lg font-semibold text-white">Processing state</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-5">
            {(["threat-agent", "vision-evidence-agent", "video-evidence-agent", "physical-risk-agent"] as const).map(
              (agentId) => (
                <StatusPill key={agentId} label={agentLabels[agentId]} state={agentState} />
              ),
            )}
            <StatusPill label="Coordinator" state={coordinatorState} />
          </div>
        </section>

        {result ? (
          <ResultsDashboard result={result} />
        ) : (
          <section className="mt-6 rounded border border-white/10 bg-white/[0.03] p-5 text-sm text-slate-400">
            Real findings will appear only after a successful Cerebras request.
          </section>
        )}
      </section>
    </PageShell>
  );
}

function PreviewImage({ title, src }: { title: string; src: string }) {
  return (
    <div className="rounded border border-white/10 bg-slate-950/50 p-3">
      <p className="text-sm font-semibold text-white">{title}</p>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={title} className="mt-3 aspect-video w-full rounded border border-white/10 object-contain" />
      ) : (
        <div className="mt-3 aspect-video rounded border border-white/10 bg-white/[0.04]" />
      )}
    </div>
  );
}

function StatusPill({ label, state }: { label: string; state: AgentRunState }) {
  const stateClass =
    state === "running"
      ? "border-cyan-300/40 bg-cyan-300/10 text-cyan-50"
      : state === "complete"
        ? "border-emerald-300/35 bg-emerald-300/10 text-emerald-50"
        : "border-white/10 bg-white/[0.03] text-slate-400";

  return (
    <div className={`rounded border p-3 text-sm ${stateClass}`}>
      <p className="font-semibold">{label}</p>
      <p className="mt-1 text-xs">{state}</p>
    </div>
  );
}

function ResultsDashboard({ result }: { result: AnalyzeResponseBody }) {
  const { verdict } = result;

  return (
    <section className="mt-6 space-y-6">
      <div className="premium-card rounded-lg p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-100">Coordinator verdict</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">{verdict.incidentTitle}</h2>
            <p className="mt-3 max-w-4xl text-sm leading-6 text-slate-300">{verdict.incidentNarrative}</p>
          </div>
          <div className={`rounded border px-4 py-3 text-sm font-semibold ${classForRisk(verdict.riskLevel)}`}>
            {verdict.riskLevel.toUpperCase()} risk
            <span className="block text-xs font-normal">Confidence {Math.round(verdict.confidence * 100)}%</span>
            <span className="block text-xs font-normal">
              Human review {verdict.humanReviewRequired ? "required" : "not required"}
            </span>
          </div>
        </div>
        <div className="mt-5 grid gap-4 lg:grid-cols-3">
          <ListBlock title="Recommended actions" items={verdict.recommendedActions} />
          <ListBlock title="Incident timeline" items={verdict.timeline} />
          <ListBlock title="Cross-agent correlations" items={verdict.crossAgentCorrelations} />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {result.agents.map((agent) => (
          <article key={agent.agentId} className="premium-card rounded-lg p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-semibold text-white">{agentLabels[agent.agentId]}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">{agent.summary}</p>
              </div>
              <span className={`rounded border px-3 py-2 text-xs font-semibold ${classForRisk(agent.riskLevel)}`}>
                {agent.riskLevel}
              </span>
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <ListBlock title="Evidence" items={agent.evidence} compact />
              <ListBlock title="Signals" items={agent.signals} compact />
              <ListBlock title="Actions" items={agent.recommendedActions} compact />
              <TimingBlock finding={agent} />
            </div>
          </article>
        ))}
      </div>

      <div className="premium-card rounded-lg p-5">
        <h3 className="text-lg font-semibold text-white">Performance</h3>
        <p className="mt-1 text-sm text-slate-400">Live Cerebras response timing from the completed request.</p>
        <div className="mt-4 grid gap-3 lg:grid-cols-3">
          <TimingBlock finding={verdict} />
          {result.agents.map((agent) => (
            <TimingBlock key={agent.agentId} finding={agent} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ListBlock({ title, items, compact = false }: { title: string; items: string[]; compact?: boolean }) {
  return (
    <div className="rounded border border-white/10 bg-slate-950/45 p-3">
      <p className="text-sm font-semibold text-white">{title}</p>
      <ul className={`mt-2 list-disc space-y-1 pl-4 text-slate-300 ${compact ? "text-xs" : "text-sm"}`}>
        {items.map((item, index) => (
          <li key={`${item}-${index}`}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
