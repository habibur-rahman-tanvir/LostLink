import Link from "next/link";
import { Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container" style={{ padding: "80px 0", minHeight: "55vh" }}>
      <div className="empty-state">
        <Search size={26} />
        <h3>We couldn’t find that page</h3>
        <p>
          The link may have changed, or the listing has already been taken down.
        </p>
        <Link href="/items" className="button button-primary">
          Browse listings
        </Link>
      </div>
    </div>
  );
}
