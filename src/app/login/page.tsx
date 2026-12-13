import type { Metadata } from "next";
import { Suspense } from "react";
import { Search } from "lucide-react";
import { LoginForm } from "@/components/forms/login-form";
export const metadata: Metadata = { title: "Sign in" };
export default function LoginPage() {
  return (
    <div className="grid min-h-[calc(100vh_-_150px)] grid-cols-2 items-stretch max-[720px]:grid-cols-1">
      <aside className="relative flex min-h-[620px] flex-col justify-end overflow-hidden bg-[#244f45] p-[60px] text-white after:absolute after:top-[70px] after:left-[calc(50%_-_225px)] after:size-[450px] after:rounded-full after:border after:border-[#ffffff30] after:shadow-[0_0_0_42px_#ffffff12,0_0_0_84px_#ffffff0b,0_0_0_126px_#ffffff08] max-[720px]:hidden [&_h2]:my-[18px] [&_h2]:text-[45px] [&_h2]:font-normal [&_h2]:leading-[1.08] [&_h2]:tracking-[-0.04em] [&_h2]:font-[Georgia,serif] [&_p]:my-[1em] [&_p]:text-[13px] [&_p]:leading-[1.7] [&_p]:text-[#d2e1d9]">
        <div className="relative z-[1] max-w-[400px]">
          <span className="inline-flex items-center gap-[9px] text-[11px] font-[750] uppercase tracking-[0.14em] text-[#c4decf]">
            LostLink community
          </span>
          <h2>There’s a little good in finding your way back.</h2>
          <p>
            Sign in to post a listing, check a possible match, or get in touch
            with a neighbor.
          </p>
        </div>
      </aside>
      <section className="grid place-items-center px-[25px] py-[45px] max-[720px]:px-[22px] max-[720px]:py-[46px]">
        <div className="w-[min(400px,100%)] [&>h1]:mb-2 [&>h1]:text-[31px] [&>h1]:font-bold [&>h1]:tracking-[-0.05em] [&>p]:mb-7 [&>p]:text-xs [&>p]:text-muted">
          <span className="inline-flex items-center gap-[9px] text-[11px] font-[750] uppercase tracking-[0.14em] text-accent">
            <Search size={14} /> Welcome back
          </span>
          <h1 className="mt-3.5">Good to see you.</h1>
          <p>Sign in to pick up where you left off.</p>
          <Suspense>
            <LoginForm />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
