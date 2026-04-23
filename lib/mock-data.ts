import {
  AlertItem,
  CareCircleMember,
  DocumentItem,
  MedicationItem,
  TaskItem,
  TimelineItem
} from "@/lib/types";

export const patient = {
  name: "Evelyn Carter",
  age: 78,
  primaryCondition: "Post-discharge heart failure + diabetes management",
  riskLevel: "Moderate",
  lastUpdated: "Today, 9:42 PM",
  summary:
    "The care field is stable but fragile. Refill risk is rising on furosemide, cardiology follow-up is due within 48 hours, and dizziness notes may align with discharge warning language."
};

export const documents: DocumentItem[] = [
  { name: "Hospital Discharge Summary.pdf", type: "Discharge", status: "Parsed" },
  { name: "Medication Bottles Photos.zip", type: "Medication", status: "Pending review" },
  { name: "Portal Screenshot - Follow-up.png", type: "Appointment", status: "Parsed" }
];

export const medications: MedicationItem[] = [
  { name: "Furosemide", dose: "40 mg", schedule: "Daily", remaining: 3, risk: "High" },
  { name: "Metformin", dose: "500 mg", schedule: "2x daily", remaining: 14, risk: "Low" },
  { name: "Lisinopril", dose: "10 mg", schedule: "Daily", remaining: 8, risk: "Moderate" }
];

export const tasks: TaskItem[] = [
  { title: "Call cardiology to confirm follow-up", owner: "Tommy", due: "Tomorrow", status: "urgent" },
  { title: "Review dizziness note against discharge warning signs", owner: "App", due: "Tonight", status: "flagged" },
  { title: "Refill furosemide", owner: "Sarah", due: "Friday", status: "urgent" },
  { title: "Physical therapy transportation plan", owner: "Mike", due: "Saturday", status: "open" }
];

export const timeline: TimelineItem[] = [
  { time: "9:05 AM", title: "Portal message added", detail: "Cardiology follow-up recommended within 7 days." },
  { time: "11:20 AM", title: "Refill countdown triggered", detail: "Furosemide estimated to run out in 3 days." },
  { time: "2:10 PM", title: "Care plan refreshed", detail: "Task list re-sequenced based on updated discharge instructions." },
  { time: "8:45 PM", title: "Dizziness logged", detail: "Family note may overlap with caution language from discharge packet." }
];

export const alerts: AlertItem[] = [
  {
    level: "Urgent",
    title: "Medication refill risk",
    why: "Furosemide supply appears low and is linked to active discharge care instructions.",
    action: "Confirm remaining doses and request refill tomorrow morning."
  },
  {
    level: "Important",
    title: "Follow-up window narrowing",
    why: "Cardiology appointment has not been confirmed and discharge instructions recommend timely follow-up.",
    action: "Call provider and upload any portal response."
  },
  {
    level: "Review",
    title: "Symptom note needs source check",
    why: "Dizziness could be routine or could matter in context.",
    action: "Review source text and contact clinician if warning signs align or symptoms worsen."
  }
];

export const careCircle: CareCircleMember[] = [
  { name: "Tommy", role: "Primary coordinator", status: "Active" },
  { name: "Sarah", role: "Medication + pharmacy", status: "Active" },
  { name: "Mike", role: "Transportation", status: "Pending" },
  { name: "Dr. Nguyen", role: "Cardiology", status: "Provider" }
];
