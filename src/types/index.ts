export type AgentStatus = "Prepared" | "Pending build" | "Offline shell";

export type AgentCard = {
  name: string;
  role: string;
  status: AgentStatus;
};

export type EvidenceShell = {
  title: string;
  type: "Image" | "Video" | "Text" | "Physical event";
  state: string;
};
