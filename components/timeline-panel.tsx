import { timeline } from "@/lib/mock-data";

export function TimelinePanel() {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold">Living Timeline</h2>
      <p className="mt-1 text-sm text-slate-500">Source-grounded changes over time</p>

      <div className="mt-4 space-y-4">
        {timeline.map((event, index) => (
          <div key={index} className="grid gap-2 md:grid-cols-[90px_1fr]">
            <div className="text-sm font-medium text-slate-500">{event.time}</div>
            <div className="rounded-2xl bg-slate-50 p-4">
              <div className="font-medium">{event.title}</div>
              <div className="mt-1 text-sm text-slate-600">{event.detail}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
