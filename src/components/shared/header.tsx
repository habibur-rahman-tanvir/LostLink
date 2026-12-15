"use client";

import Link from "next/link";
import { useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { Menu, Search, Sparkles, X } from "lucide-react";
import { ThemeToggle } from "@/components/shared/theme-toggle";

export function Header() {
  const { data } = useSession();
  const [open, setOpen] = useState(false);
  const user = data?.user;

  return (
    <header className="sticky top-0 z-40 h-19 border-b border-line bg-[color-mix(in_srgb,var(--bg),transparent_4%)] backdrop-blur-lg max-[720px]:h-16.5">
      <div className="mx-auto flex h-full max-w-310 items-center gap-8.5 px-8.5 max-[950px]:gap-5 max-[950px]:px-5.5 max-[720px]:gap-3 max-[720px]:px-4.25">
        <Link
          href="/"
          className="inline-flex items-center gap-2.25 whitespace-nowrap text-[21px] font-[750] tracking-[-0.04em] max-[720px]:text-[19px]"
          aria-label="LostLink home"
        >
          <span className="grid size-8.5 place-items-center rounded-[11px] bg-accent text-white">
            <Search size={18} />
          </span>
          LostLink
        </Link>

        <nav
          className={`ml-auto flex items-center gap-6.75 text-[13px] text-muted max-[950px]:gap-3.75 max-[720px]:absolute max-[720px]:left-0 max-[720px]:right-0 max-[720px]:top-16.25 max-[720px]:hidden max-[720px]:flex-col max-[720px]:items-stretch max-[720px]:gap-0.75 max-[720px]:border-b max-[720px]:border-line max-[720px]:bg-surface max-[720px]:px-5 max-[720px]:pt-4 max-[720px]:pb-5 [&_a:hover]:text-accent max-[720px]:[&_a]:px-1.75 max-[720px]:[&_a]:py-2.75 ${open ? "max-[720px]:flex!" : ""}`}
        >
          <Link href="/" onClick={() => setOpen(false)}>
            Home
          </Link>
          <Link href="/items" onClick={() => setOpen(false)}>
            Browse items
          </Link>
          <Link href="/how-it-works" onClick={() => setOpen(false)}>
            How it works
          </Link>
          <Link href="/about" onClick={() => setOpen(false)}>
            About us
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />

          {user ? (
            <>
              <Link
                href="/dashboard"
                className="inline-flex cursor-pointer items-center justify-center gap-2.25 rounded-[9px] border border-line px-3 text-xs font-[650] transition-[transform,background,border-color] duration-180 hover:-translate-y-px bg-surface text-ink min-h-9 max-[720px]:hidden"
              >
                Dashboard
              </Link>
              <button
                className="inline-flex cursor-pointer items-center justify-center gap-2.25 rounded-[9px] border border-line px-3 text-xs font-[650] transition-[transform,background,border-color] duration-180 hover:-translate-y-px bg-[#286b5d] text-white hover:bg-[#1e544a] min-h-9 max-[720px]:hidden"
                onClick={() => signOut({ callbackUrl: "/" })}
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="inline-flex cursor-pointer items-center justify-center gap-2.25 rounded-[9px] border border-line px-3 text-xs font-[650] transition-[transform,background,border-color] duration-180 hover:-translate-y-px bg-transparent text-muted min-h-9 max-[720px]:hidden"
              >
                Log in
              </Link>
              <Link
                href="/register"
                className="inline-flex cursor-pointer items-center justify-center gap-2.25 rounded-[9px] border border-line px-3 text-xs font-[650] transition-[transform,background,border-color] duration-180 hover:-translate-y-px bg-[#286b5d] text-white hover:bg-[#1e544a] min-h-9 max-[720px]:hidden"
              >
                Join community <Sparkles size={14} />
              </Link>
            </>
          )}

          <button
            className="inline-grid size-9.75 cursor-pointer place-items-center rounded-full border border-line bg-transparent text-ink max-[720px]:inline-grid"
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>
    </header>
  );
}
