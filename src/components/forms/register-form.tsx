"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
import { registerSchema } from "@/lib/validations";
import { registerUser } from "@/actions/auth.actions";
import type { z } from "zod";
type Values = z.infer<typeof registerSchema>;
export function RegisterForm() {
  const router = useRouter();
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Values>({ resolver: zodResolver(registerSchema) });
  async function submit(values: Values) {
    setBusy(true);
    setError("");
    const result = await registerUser(values);
    setBusy(false);
    if (result.error) {
      setError(result.error);
      return;
    }
    router.push("/login?registered=1");
  }
  return (
    <form onSubmit={handleSubmit(submit)} noValidate>
      {error && <div className="form-message">{error}</div>}
      <div className="field">
        <label htmlFor="name">Your name</label>
        <input
          id="name"
          autoComplete="name"
          placeholder="How should we call you?"
          {...register("name")}
        />
        {errors.name && (
          <small className="error-text">{errors.name.message}</small>
        )}
      </div>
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
        <label htmlFor="password">Create a password</label>
        <div style={{ position: "relative" }}>
          <input
            id="password"
            type={show ? "text" : "password"}
            autoComplete="new-password"
            placeholder="At least 8 characters"
            style={{ paddingRight: 42 }}
            {...register("password")}
          />
          <button
            type="button"
            aria-label="Toggle password visibility"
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
      <div className="field">
        <label htmlFor="confirmPassword">Confirm password</label>
        <input
          id="confirmPassword"
          type={show ? "text" : "password"}
          autoComplete="new-password"
          placeholder="Type it one more time"
          {...register("confirmPassword")}
        />
        {errors.confirmPassword && (
          <small className="error-text">{errors.confirmPassword.message}</small>
        )}
      </div>
      <label
        style={{
          display: "flex",
          alignItems: "flex-start",
          gap: 9,
          fontSize: 11,
          color: "var(--muted)",
          lineHeight: 1.5,
          margin: "5px 0 17px",
        }}
      >
        <input
          type="checkbox"
          style={{ accentColor: "var(--accent)", marginTop: 1 }}
          {...register("terms")}
        />
        I agree to use LostLink responsibly and help keep our community kind and
        safe.
      </label>
      {errors.terms && (
        <small
          className="error-text"
          style={{ display: "block", marginTop: -12, marginBottom: 12 }}
        >
          {errors.terms.message}
        </small>
      )}
      <button
        className="button button-primary"
        disabled={busy}
        style={{ width: "100%" }}
      >
        {busy ? "Creating your account…" : "Create account"}
      </button>
      <p className="form-note" style={{ textAlign: "center", marginTop: 18 }}>
        Already part of the community?{" "}
        <Link href="/login" style={{ color: "var(--accent)", fontWeight: 700 }}>
          Sign in
        </Link>
      </p>
    </form>
  );
}
