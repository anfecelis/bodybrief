"use client";

import AppShell from "@components/layout/AppShell";
import SymptomsInsights from "@components/insights/SymptomsInsights";
import useEntries from "@hooks/useEntries";

export default function Page() {
  const { entries, loading } = useEntries();

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="text-2xl font-extrabold">Insights</div>
        {loading ? (
          <div className="text-sm text-textSecondary">Cargando registros...</div>
        ) : (
          <SymptomsInsights entries={entries} />
        )}
      </div>
    </AppShell>
  );
}
