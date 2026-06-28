export type AgentStatus =
  | "Prepared"
  | "Pending build"
  | "Offline shell"
  | "Prepared for live build"
  | "Awaiting hackathon inference";

export type AgentCard = {
  name: string;
  role: string;
  status: AgentStatus;
  icon: string;
  lane: string;
  accentClass: string;
};

export type EvidenceShell = {
  title: string;
  type: "Image" | "Video" | "Text" | "Physical event";
  state: string;
};
