import type { Metadata } from "next";
import { Suspense } from "react";
import { Search } from "lucide-react";
import { LoginForm } from "@/components/forms/login-form";
export const metadata: Metadata = { title: "Sign in" };
export default function LoginPage() {
  return (
    <div className="auth-wrap">
      <aside className="auth-art">
        <div className="auth-art-content">
          <span className="eyebrow" style={{ color: "#c4decf" }}>
            LostLink community
          </span>
          <h2>There’s a little good in finding your way back.</h2>
          <p>
            Sign in to post a listing, check a possible match, or get in touch
            with a neighbor.
          </p>
        </div>
      </aside>
      <section className="auth-content">
        <div className="auth-card">
          <span className="eyebrow">
            <Search size={14} /> Welcome back
          </span>
          <h1 style={{ marginTop: 14 }}>Good to see you.</h1>
          <p>Sign in to pick up where you left off.</p>
          <Suspense>
            <LoginForm />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
