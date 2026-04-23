import { documents } from "@/lib/mock-data";

export function SignalCapture() {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold">Signal Capture</h2>
      <p className="mt-1 text-sm text-slate-500">
        Upload and parse documents, photos, notes, and portal screenshots.
      </p>

      <div className="mt-4 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center">
        <div className="font-medium">Drop files here</div>
        <div className="mt-1 text-sm text-slate-500">
          Discharge papers, medication photos, portal screenshots, visit notes
        </div>
        <button className="mt-4 rounded-2xl bg-slate-900 px-4 py-2 text-white">
          Upload sources
        </button>
      </div>

      <div className="mt-4 space-y-2">
        {documents.map((doc) => (
          <div key={doc.name} className="rounded-2xl bg-slate-50 p-3">
            <div className="font-medium">{doc.name}</div>
            <div className="text-sm text-slate-500">
              {doc.type} • {doc.status}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
