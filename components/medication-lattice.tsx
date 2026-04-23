import { medications } from "@/lib/mock-data";

export function MedicationLattice() {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold">Medication Lattice</h2>
      <p className="mt-1 text-sm text-slate-500">Normalized meds and refill visibility</p>

      <div className="mt-4 space-y-3">
        {medications.map((med) => (
          <div key={med.name} className="rounded-2xl bg-slate-50 p-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="font-medium">{med.name}</div>
                <div className="text-sm text-slate-500">
                  {med.dose} • {med.schedule}
                </div>
              </div>
              <div className="text-sm">{med.risk}</div>
            </div>
            <div className="mt-2 text-sm text-slate-500">
              Estimated doses remaining: {med.remaining}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
