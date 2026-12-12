import type { Metadata } from "next";
import { HandHeart } from "lucide-react";
import { RegisterForm } from "@/components/forms/register-form";
export const metadata: Metadata = { title: "Create an account" };
export default function RegisterPage() {
  return (
    <div className="auth-wrap">
      <aside className="auth-art">
        <div className="auth-art-content">
          <span className="eyebrow" style={{ color: "#c4decf" }}>
            A neighborly kind of network
          </span>
          <h2>Be the reason something makes it home.</h2>
          <p>
            It only takes a moment to join a community that looks out for the
            things, and people, around it.
          </p>
        </div>
      </aside>
      <section className="auth-content">
        <div className="auth-card">
          <span className="eyebrow">
            <HandHeart size={15} /> Join your community
          </span>
          <h1 style={{ marginTop: 14 }}>Let’s get you started.</h1>
          <p>Create an account and keep good things moving.</p>
          <RegisterForm />
        </div>
      </section>
    </div>
  );
}
