import { requireUser } from "@/lib/auth-helpers";
import { DashboardNav } from "@/components/dashboard/dashboard-nav";
export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireUser();
  return (
    <div className="dashboard-shell">
      <aside className="dashboard-side">
        <div className="dash-user">
          <strong>{user.name ?? "Your account"}</strong>
          <span>{user.email}</span>
        </div>
        <DashboardNav />
      </aside>
      <main className="dashboard-main">{children}</main>
    </div>
  );
}
