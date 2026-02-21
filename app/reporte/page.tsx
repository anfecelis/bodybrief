"use client";

import AppShell from "@components/layout/AppShell";
import PrimaryButton from "@components/ui/PrimaryButton";
import ReportSummary from "@components/report/ReportSummary";
import useEntries from "@hooks/useEntries";

export default function Page() {
  const { entries, loading } = useEntries();

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between print:hidden">
          <div className="text-2xl font-extrabold">Reporte</div>
          <PrimaryButton
            onClick={() => window.print()}
            variant="secondary"
            className="w-full sm:w-auto"
          >
            Imprimir / Guardar PDF
          </PrimaryButton>
        </div>

        {loading ? (
          <div className="text-textSecondary text-sm">Cargando registros...</div>
        ) : (
          <ReportSummary entries={entries} />
        )}
      </div>
    </AppShell>
  );
}
