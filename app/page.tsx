import AppShell from "@components/layout/AppShell";
import HomeHero from "@components/home/HomeHero";

export default function Page() {
  return (
    <AppShell>
      <div className="space-y-6">
        <HomeHero />
      </div>
    </AppShell>
  );
}
