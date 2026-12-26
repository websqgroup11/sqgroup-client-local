import type { ReactNode } from "react";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import "./dashboard.css";
import AuthGuard from "@/components/auth/AuthGurd";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthGuard>
           <DashboardShell>{children}</DashboardShell>
        </AuthGuard>
      </body>
    </html>
  );
}
