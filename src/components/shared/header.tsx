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
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="brand" aria-label="LostLink home">
          <span className="brand-mark">
            <Search size={18} />
          </span>
          LostLink
        </Link>

        <nav className={`nav-links ${open ? "open" : ""}`}>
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

        <div className="header-actions">
          <ThemeToggle />

          {user ? (
            <>
              <Link
                href="/dashboard"
                className="button button-secondary button-small"
              >
                Dashboard
              </Link>
              <button
                className="button button-primary button-small"
                onClick={() => signOut({ callbackUrl: "/" })}
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="button button-quiet button-small">
                Log in
              </Link>
              <Link
                href="/register"
                className="button button-primary button-small"
              >
                Join community <Sparkles size={14} />
              </Link>
            </>
          )}

          <button
            className="icon-button mobile-toggle"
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
