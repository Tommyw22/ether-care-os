import { patient } from "@/lib/mock-data";

export function PatientFieldCard() {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold">Patient Field</h2>
      <p className="mt-1 text-sm text-slate-500">Living care graph summary</p>

      <div className="mt-4">
        <div className="text-2xl font-semibold">{patient.name}</div>
        <div className="text-sm text-slate-500">
          Age {patient.age} • {patient.primaryCondition}
        </div>
      </div>

      <div className="mt-4 rounded-2xl bg-slate-100 p-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="text-sm text-slate-500">Risk level</div>
            <div className="font-medium">{patient.riskLevel}</div>
          </div>
          <div className="text-right">
            <div className="text-sm text-slate-500">Last updated</div>
            <div className="font-medium">{patient.lastUpdated}</div>
          </div>
        </div>
      </div>

      <p className="mt-4 text-sm leading-6 text-slate-700">{patient.summary}</p>
    </div>
  );
}
