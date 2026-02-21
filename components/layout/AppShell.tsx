import type { ReactNode } from "react";

import SidebarNav from "@components/navigation/SidebarNav";
import BottomNav from "@components/navigation/BottomNav";
import Header from "@components/layout/Header";
import Footer from "@components/layout/Footer";

interface AppShellProps {
  children: ReactNode;
}

export default function AppShell({ children }: AppShellProps) {
  return (
    <div className="flex min-h-dvh w-full flex-col bg-background">
      <div className="print:hidden"><Header /></div>
      <div className="flex flex-1 min-w-0">
      <aside className="hidden shrink-0 md:flex md:w-[240px] lg:w-[280px] md:flex-col md:sticky md:top-0 md:h-dvh md:overflow-y-auto p-4 print:hidden">
        <SidebarNav />
      </aside>

      <main className="flex-1 min-w-0 px-4 py-6 pb-24 md:px-8 md:pb-6">{children}</main>
      </div>

      <div className="print:hidden"><Footer /></div>

      <div className="fixed inset-x-0 bottom-0 z-50 md:hidden print:hidden">
        <BottomNav />
      </div>
    </div>
  );
}
