"use client";

import AppShell from "@components/layout/AppShell";
import EntryList from "@components/entries/EntryList";

export default function Page() {
  return (
    <AppShell>
      <div className="space-y-6">
        <div className="text-2xl font-extrabold">Historial</div>
        <EntryList />
      </div>
    </AppShell>
  );
}
