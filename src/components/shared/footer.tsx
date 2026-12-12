import Link from "next/link";
import { Search } from "lucide-react";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <Link href="/" className="brand">
              <span className="brand-mark">
                <Search size={17} />
              </span>
              LostLink
            </Link>
            <p className="footer-copy">
              A little kindness can bring a lot back. Helping neighbors find
              what matters, together.
            </p>
          </div>

          <div className="footer-links">
            <div className="footer-group">
              <strong>Explore</strong>
              <Link href="/items">Browse items</Link>
              <Link href="/how-it-works">How it works</Link>
              <Link href="/about">About us</Link>
            </div>

            <div className="footer-group">
              <strong>Community</strong>
              <Link href="/dashboard/listings/create">Report an item</Link>
              <Link href="/register">Create an account</Link>
              <Link href="/login">Sign in</Link>
            </div>

            <div className="footer-group">
              <strong>Your space</strong>
              <Link href="/dashboard">Dashboard</Link>
              <Link href="/dashboard/inquiries">Inquiries</Link>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} LostLink. Made for good neighbors.
          </span>
          <span>Lost something? We’re here to help.</span>
        </div>
      </div>
    </footer>
  );
}
