import { alerts } from "@/lib/mock-data";

export function AlertsPanel() {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold">Protective Trust Layer</h2>
      <p className="mt-1 text-sm text-slate-500">Flagged issues with explanation and next action</p>

      <div className="mt-4 space-y-3">
        {alerts.map((alert) => (
          <div key={alert.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center justify-between gap-4">
              <div className="font-medium">{alert.title}</div>
              <div className="text-xs text-slate-600">{alert.level}</div>
            </div>
            <div className="mt-2 text-sm text-slate-700">
              <span className="font-medium">Why flagged:</span> {alert.why}
            </div>
            <div className="mt-2 text-sm text-slate-700">
              <span className="font-medium">Suggested next step:</span> {alert.action}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
