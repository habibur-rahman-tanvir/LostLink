import { requireUser } from "@/lib/auth-helpers";
import { DashboardNav } from "@/components/dashboard/dashboard-nav";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireUser();

  return (
    <div className="grid min-h-[calc(100vh-76px)] grid-cols-[220px_minmax(0,1fr)] max-[950px]:grid-cols-[185px_minmax(0,1fr)] max-[720px]:grid-cols-1">
      <aside className="border-r border-line bg-surface px-3.75 py-6.75 max-[720px]:overflow-x-auto max-[720px]:border-r-0 max-[720px]:border-b max-[720px]:px-3 max-[720px]:py-2.25">
        <div className="mb-4.25 border-b border-line px-2.5 pb-5.5 [&_strong]:block [&_strong]:text-[13px] [&_span]:text-[10px] [&_span]:text-muted max-[720px]:hidden">
          <strong>{user.name ?? "Your account"}</strong>
          <span>{user.email}</span>
        </div>
        <DashboardNav />
      </aside>

      <main className="mx-auto w-full max-w-325 p-9 max-[950px]:px-5.5 max-[950px]:py-7 max-[720px]:px-4.25 max-[720px]:py-6.25">
        {children}
      </main>
    </div>
  );
}
