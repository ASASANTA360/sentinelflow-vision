import type { AgentCard, EvidenceShell } from "@/types";

export const demoBoundary =
  "Demo shell — analysis starts during hackathon.";

export const plannedAgents: AgentCard[] = [
  {
    name: "Threat Agent",
    role: "Will classify cyber intent, phishing indicators, and escalation priority.",
    status: "Prepared for live build",
    icon: "TA",
    lane: "Intent lane",
    accentClass: "from-rose-300/85 via-red-400/35 to-cyan-300/55",
  },
  {
    name: "Vision Evidence Agent",
    role: "Will inspect screenshot and image evidence after kickoff.",
    status: "Awaiting hackathon inference",
    icon: "VE",
    lane: "Image lane",
    accentClass: "from-cyan-300/85 via-sky-400/35 to-emerald-300/55",
  },
  {
    name: "Video Evidence Agent",
    role: "Will convert video into key frames for image-input analysis.",
    status: "Prepared for live build",
    icon: "VF",
    lane: "Frame lane",
    accentClass: "from-violet-300/80 via-fuchsia-400/30 to-cyan-300/55",
  },
  {
    name: "Physical Risk Agent",
    role: "Will assess facility, access, and physical-event context.",
    status: "Prepared for live build",
    icon: "PR",
    lane: "Context lane",
    accentClass: "from-amber-300/85 via-orange-400/30 to-cyan-300/55",
  },
  {
    name: "Coordinator Agent",
    role: "Will merge agent outputs into incident-command recommendations.",
    status: "Awaiting hackathon inference",
    icon: "CO",
    lane: "Command lane",
    accentClass: "from-emerald-300/80 via-teal-400/30 to-cyan-300/55",
  },
];

export const evidenceShells: EvidenceShell[] = [
  {
    title: "Phishing screenshot placeholder",
    type: "Image",
    state: "Prepared evidence preview for the live build.",
  },
  {
    title: "Video evidence lane",
    type: "Video",
    state: "Awaiting hackathon inference pipeline.",
  },
  {
    title: "Analyst notes",
    type: "Text",
    state: "Prepared for live build annotations.",
  },
  {
    title: "Physical event context",
    type: "Physical event",
    state: "Prepared for live build context capture.",
  },
];
