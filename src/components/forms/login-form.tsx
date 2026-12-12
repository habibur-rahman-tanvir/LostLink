"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
import { loginSchema } from "@/lib/validations";
import type { z } from "zod";
type Values = z.infer<typeof loginSchema>;
export function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Values>({ resolver: zodResolver(loginSchema) });
  async function submit(values: Values) {
    setBusy(true);
    setError("");
    const result = await signIn("credentials", { ...values, redirect: false });
    setBusy(false);
    if (result?.error) {
      setError("That email and password don’t match. Give it another try.");
      return;
    }
    router.push(params.get("callbackUrl") || "/dashboard");
    router.refresh();
  }
  return (
    <form onSubmit={handleSubmit(submit)} noValidate>
      {params.get("registered") && (
        <div className="form-message success">
          Your account is ready. Sign in to get started.
        </div>
      )}
      {error && <div className="form-message">{error}</div>}
      <div className="field">
        <label htmlFor="email">Email address</label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          {...register("email")}
        />
        {errors.email && (
          <small className="error-text">{errors.email.message}</small>
        )}
      </div>
      <div className="field">
        <label htmlFor="password">Password</label>
        <div style={{ position: "relative" }}>
          <input
            id="password"
            type={show ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Your password"
            style={{ paddingRight: 43 }}
            {...register("password")}
          />
          <button
            type="button"
            aria-label={show ? "Hide password" : "Show password"}
            onClick={() => setShow(!show)}
            style={{
              position: "absolute",
              right: 10,
              top: 12,
              border: 0,
              background: "none",
              color: "var(--muted)",
              cursor: "pointer",
            }}
          >
            {show ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
        {errors.password && (
          <small className="error-text">{errors.password.message}</small>
        )}
      </div>
      <button
        className="button button-primary"
        disabled={busy}
        style={{ width: "100%", marginTop: 5 }}
      >
        {busy ? "Signing you in…" : "Sign in"}
      </button>
      <p className="form-note" style={{ textAlign: "center", marginTop: 19 }}>
        New around here?{" "}
        <Link
          href="/register"
          style={{ color: "var(--accent)", fontWeight: 700 }}
        >
          Create an account
        </Link>
      </p>
    </form>
  );
}
