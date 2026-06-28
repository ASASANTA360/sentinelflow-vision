import type { AgentCard, EvidenceShell } from "@/types";

export const demoBoundary =
  "Demo shell — analysis starts during hackathon.";

export const plannedAgents: AgentCard[] = [
  {
    name: "Threat Agent",
    role: "Will classify cyber intent, phishing indicators, and escalation priority.",
    status: "Pending build",
  },
  {
    name: "Vision Evidence Agent",
    role: "Will inspect screenshot and image evidence after kickoff.",
    status: "Pending build",
  },
  {
    name: "Video Evidence Agent",
    role: "Will convert video into key frames for image-input analysis.",
    status: "Pending build",
  },
  {
    name: "Physical Risk Agent",
    role: "Will assess facility, access, and physical-event context.",
    status: "Pending build",
  },
  {
    name: "Coordinator Agent",
    role: "Will merge agent outputs into incident-command recommendations.",
    status: "Pending build",
  },
];

export const evidenceShells: EvidenceShell[] = [
  {
    title: "Phishing screenshot placeholder",
    type: "Image",
    state: demoBoundary,
  },
  {
    title: "Video evidence lane",
    type: "Video",
    state: demoBoundary,
  },
  {
    title: "Analyst notes",
    type: "Text",
    state: demoBoundary,
  },
  {
    title: "Physical event context",
    type: "Physical event",
    state: demoBoundary,
  },
];
