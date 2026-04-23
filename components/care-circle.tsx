import { careCircle } from "@/lib/mock-data";

export function CareCircle() {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold">Care Circle</h2>
      <p className="mt-1 text-sm text-slate-500">Nodes in the care field</p>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {careCircle.map((member) => (
          <div key={member.name} className="rounded-2xl bg-slate-50 p-4">
            <div className="font-medium">{member.name}</div>
            <div className="text-sm text-slate-500">{member.role}</div>
            <div className="mt-2 text-xs text-slate-600">{member.status}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
