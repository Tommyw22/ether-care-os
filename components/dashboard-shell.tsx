import { AlertsPanel } from "@/components/alerts-panel";
import { CareCircle } from "@/components/care-circle";
import { MedicationLattice } from "@/components/medication-lattice";
import { PatientFieldCard } from "@/components/patient-field-card";
import { SignalCapture } from "@/components/signal-capture";
import { StatCard } from "@/components/stat-card";
import { TimelinePanel } from "@/components/timeline-panel";

export function DashboardShell() {
  return (
    <main className="min-h-screen bg-slate-50 p-4 md:p-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 grid gap-4 lg:grid-cols-[1.4fr_0.9fr]">
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h1 className="text-3xl font-semibold">Ether Care OS</h1>
            <p className="mt-2 text-slate-600">
              A coherence engine for family caregiving — preserving memory,
              routing action, and stabilizing the care field.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-4">
              <StatCard label="Field Stability" value="74%" sub="Stable but fragile" />
              <StatCard label="Active Risks" value="3" sub="1 urgent, 2 important" />
              <StatCard label="Open Tasks" value="4" sub="Shared across family" />
              <StatCard label="Parsed Sources" value="3" sub="1 pending review" />
            </div>
          </div>

          <PatientFieldCard />
        </div>

        <div className="grid gap-4 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="space-y-4">
            <SignalCapture />
            <CareCircle />
            <MedicationLattice />
          </div>

          <div className="space-y-4">
            <TimelinePanel />
            <AlertsPanel />
          </div>
        </div>
      </div>
    </main>
  );
}
