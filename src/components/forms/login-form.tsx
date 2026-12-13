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
        <div className="my-3 rounded-lg bg-[#fff0e9] px-3 py-[10px] text-xs text-[#9e4832] !bg-[#e3f1e7] !text-[#326c4b]">
          Your account is ready. Sign in to get started.
        </div>
      )}
      {error && <div className="my-3 rounded-lg bg-[#fff0e9] px-3 py-[10px] text-xs text-[#9e4832]">{error}</div>}
      <div className="mb-4 grid gap-[7px] [&_input]:!min-h-[46px] [&_input]:!text-[13px] [&_label]:text-[11px] [&_label]:font-[650] [&_input]:min-h-[42px] [&_input]:w-full [&_input]:rounded-lg [&_input]:border [&_input]:border-line [&_input]:bg-bg [&_input]:px-3 [&_input]:py-[10px] [&_input]:text-xs [&_input]:text-ink [&_input]:outline-none [&_input:focus]:border-[#73a995] [&_input:focus]:shadow-[0_0_0_3px_#73a99520] [&_select]:min-h-[42px] [&_select]:w-full [&_select]:rounded-lg [&_select]:border [&_select]:border-line [&_select]:bg-bg [&_select]:px-3 [&_select]:py-[10px] [&_select]:text-xs [&_select]:text-ink [&_select]:outline-none [&_select:focus]:border-[#73a995] [&_select:focus]:shadow-[0_0_0_3px_#73a99520] [&_textarea]:min-h-[112px] [&_textarea]:w-full [&_textarea]:resize-y [&_textarea]:rounded-lg [&_textarea]:border [&_textarea]:border-line [&_textarea]:bg-bg [&_textarea]:px-3 [&_textarea]:py-[10px] [&_textarea]:text-xs [&_textarea]:text-ink [&_textarea]:outline-none [&_textarea:focus]:border-[#73a995] [&_textarea:focus]:shadow-[0_0_0_3px_#73a99520]">
        <label htmlFor="email">Email address</label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          {...register("email")}
        />
        {errors.email && (
          <small className="text-[11px] text-[#bd573d]">{errors.email.message}</small>
        )}
      </div>
      <div className="mb-4 grid gap-[7px] [&_input]:!min-h-[46px] [&_input]:!text-[13px] [&_label]:text-[11px] [&_label]:font-[650] [&_input]:min-h-[42px] [&_input]:w-full [&_input]:rounded-lg [&_input]:border [&_input]:border-line [&_input]:bg-bg [&_input]:px-3 [&_input]:py-[10px] [&_input]:text-xs [&_input]:text-ink [&_input]:outline-none [&_input:focus]:border-[#73a995] [&_input:focus]:shadow-[0_0_0_3px_#73a99520] [&_select]:min-h-[42px] [&_select]:w-full [&_select]:rounded-lg [&_select]:border [&_select]:border-line [&_select]:bg-bg [&_select]:px-3 [&_select]:py-[10px] [&_select]:text-xs [&_select]:text-ink [&_select]:outline-none [&_select:focus]:border-[#73a995] [&_select:focus]:shadow-[0_0_0_3px_#73a99520] [&_textarea]:min-h-[112px] [&_textarea]:w-full [&_textarea]:resize-y [&_textarea]:rounded-lg [&_textarea]:border [&_textarea]:border-line [&_textarea]:bg-bg [&_textarea]:px-3 [&_textarea]:py-[10px] [&_textarea]:text-xs [&_textarea]:text-ink [&_textarea]:outline-none [&_textarea:focus]:border-[#73a995] [&_textarea:focus]:shadow-[0_0_0_3px_#73a99520]">
        <label htmlFor="password">Password</label>
        <div className="relative">
          <input
            id="password"
            type={show ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Your password"
            className="pr-[43px]"
            {...register("password")}
          />
          <button
            type="button"
            aria-label={show ? "Hide password" : "Show password"}
            onClick={() => setShow(!show)}
            className="absolute top-3 right-[10px] cursor-pointer border-0 bg-transparent text-muted"
          >
            {show ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
        {errors.password && (
          <small className="text-[11px] text-[#bd573d]">{errors.password.message}</small>
        )}
      </div>
      <button
        className="mt-[5px] inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-[9px] rounded-[9px] border border-line px-[17px] text-[13px] font-[650] transition-[transform,background,border-color] duration-[180ms] hover:-translate-y-px border-[#286b5d] bg-[#286b5d] text-white hover:bg-[#1e544a]"
        disabled={busy}
      >
        {busy ? "Signing you in…" : "Sign in"}
      </button>
      <p className="mt-[19px] mb-[1em] text-center text-[11px] leading-[1.6] text-muted">
        New around here?{" "}
        <Link
          href="/register"
          className="font-bold text-accent"
        >
          Create an account
        </Link>
      </p>
    </form>
  );
}
