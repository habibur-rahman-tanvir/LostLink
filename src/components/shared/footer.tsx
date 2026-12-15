import Link from "next/link";
import { Search } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-15 border-t border-line pt-10.25 pb-6 max-[720px]:mt-8.75">
      <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[720px]:w-[min(calc(100%-34px),560px)]">
        <div className="flex items-start justify-between gap-8 border-b-0 pb-8.5 max-[720px]:flex-col">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2.25 whitespace-nowrap text-[21px] font-[750] tracking-[-0.04em] max-[720px]:text-[19px]"
            >
              <span className="grid size-8.5 place-items-center rounded-[11px] bg-accent text-white">
                <Search size={17} />
              </span>
              LostLink
            </Link>
            <p className="mt-3 mb-[1em] max-w-63.75 text-xs leading-[1.7] text-muted">
              A little kindness can bring a lot back. Helping neighbors find
              what matters, together.
            </p>
          </div>

          <div className="flex gap-12.5 [&_a:hover]:text-accent max-[720px]:w-full max-[720px]:justify-between max-[720px]:gap-9">
            <div className="[&_strong]:mb-3.25 [&_strong]:block [&_strong]:text-[11px] [&_a]:my-2.5 [&_a]:block [&_a]:text-[11px] [&_a]:text-muted [&_a:hover]:text-accent">
              <strong>Explore</strong>
              <Link href="/items">Browse items</Link>
              <Link href="/how-it-works">How it works</Link>
              <Link href="/about">About us</Link>
            </div>

            <div className="[&_strong]:mb-3.25 [&_strong]:block [&_strong]:text-[11px] [&_a]:my-2.5 [&_a]:block [&_a]:text-[11px] [&_a]:text-muted [&_a:hover]:text-accent">
              <strong>Community</strong>
              <Link href="/dashboard/listings/create">Report an item</Link>
              <Link href="/register">Create an account</Link>
              <Link href="/login">Sign in</Link>
            </div>

            <div className="[&_strong]:mb-3.25 [&_strong]:block [&_strong]:text-[11px] [&_a]:my-2.5 [&_a]:block [&_a]:text-[11px] [&_a]:text-muted [&_a:hover]:text-accent">
              <strong>Your space</strong>
              <Link href="/dashboard">Dashboard</Link>
              <Link href="/dashboard/inquiries">Inquiries</Link>
            </div>
          </div>
        </div>

        <div className="flex justify-between border-t border-line pt-4.5 text-[10px] text-muted max-[720px]:flex-col max-[720px]:gap-2">
          <span>
            © {new Date().getFullYear()} LostLink. Made for good neighbors.
          </span>
          <span>Lost something? We’re here to help.</span>
        </div>
      </div>
    </footer>
  );
}
