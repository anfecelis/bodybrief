import Link from "next/link";

import AppShell from "@components/layout/AppShell";
import Card from "@components/ui/Card";
import PrimaryButton from "@components/ui/PrimaryButton";

export default function NotFound() {
  return (
    <AppShell>
      <Card>
        <div className="space-y-3">
          <div className="text-2xl font-extrabold">Ups 😅</div>
          <div className="text-textSecondary">No encontramos esta pantalla.</div>
          <Link href="/">
            <PrimaryButton>Volver al inicio</PrimaryButton>
          </Link>
        </div>
      </Card>
    </AppShell>
  );
}
