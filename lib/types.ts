export type DocumentItem = {
  name: string;
  type: string;
  status: string;
};

export type MedicationItem = {
  name: string;
  dose: string;
  schedule: string;
  remaining: number;
  risk: "High" | "Moderate" | "Low";
};

export type TaskItem = {
  title: string;
  owner: string;
  due: string;
  status: "urgent" | "flagged" | "open";
};

export type TimelineItem = {
  time: string;
  title: string;
  detail: string;
};

export type AlertItem = {
  level: "Urgent" | "Important" | "Review";
  title: string;
  why: string;
  action: string;
};

export type CareCircleMember = {
  name: string;
  role: string;
  status: string;
};
