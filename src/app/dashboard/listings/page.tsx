import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Plus, Search } from "lucide-react";
import { requireUser } from "@/lib/auth-helpers";
import { connectDB } from "@/lib/db";
import Item from "@/models/Item";
import { ListingActions } from "@/components/dashboard/listing-actions";
import { formatDistanceToNow } from "date-fns";
export const metadata: Metadata = { title: "My listings" };
type SP = Promise<Record<string, string | string[] | undefined>>;
export default async function MyListingsPage({
  searchParams,
}: {
  searchParams: SP;
}) {
  const user = await requireUser();
  const params = await searchParams;
  const q = Array.isArray(params.q) ? params.q[0] : params.q;
  const type = Array.isArray(params.type) ? params.type[0] : params.type;
  const status = Array.isArray(params.status)
    ? params.status[0]
    : params.status;
  const page = Math.max(1, Number(params.page) || 1);
  const keptParams = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    const value1 = Array.isArray(value) ? value[0] : value;
    if (value1 && key !== "page") keptParams.set(key, value1);
  }
  const pageHref = (n: number) => {
    const next = new URLSearchParams(keptParams);
    next.set("page", String(n));
    return `?${next.toString()}`;
  };
  const filter: Record<string, unknown> = { userId: user.id };
  if (type === "lost" || type === "found") filter.type = type;
  if (status === "active" || status === "resolved") filter.status = status;
  if (q)
    filter.title = {
      $regex: q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
      $options: "i",
    };
  await connectDB();
  const [items, total] = await Promise.all([
    Item.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * 10)
      .limit(10)
      .lean(),
    Item.countDocuments(filter),
  ]);
  return (
    <>
      <div className="dash-heading">
        <div>
          <span className="eyebrow">Your posts</span>
          <h1 style={{ marginTop: 8 }}>My listings</h1>
          <p>Keep your posts up to date and mark reunions when they happen.</p>
        </div>
        <Link
          className="button button-primary"
          href="/dashboard/listings/create"
        >
          <Plus size={15} />
          New listing
        </Link>
      </div>
      <form
        method="get"
        style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 18 }}
      >
        <input
          className="input"
          name="q"
          defaultValue={q}
          placeholder="Search your listings"
          style={{ maxWidth: 230 }}
        />
        <select
          className="input"
          name="type"
          defaultValue={type ?? "all"}
          style={{ maxWidth: 150 }}
        >
          <option value="all">All types</option>
          <option value="lost">Lost</option>
          <option value="found">Found</option>
        </select>
        <select
          className="input"
          name="status"
          defaultValue={status ?? "all"}
          style={{ maxWidth: 150 }}
        >
          <option value="all">All statuses</option>
          <option value="active">Active</option>
          <option value="resolved">Resolved</option>
        </select>
        <button className="button button-secondary button-small">
          <Search size={13} />
          Filter
        </button>
      </form>
      <section className="dashboard-panel" style={{ marginTop: 0 }}>
        <div className="panel-head">
          <h2>
            {total} {total === 1 ? "listing" : "listings"}
          </h2>
        </div>
        {items.length ? (
          <div className="table-list">
            {items.map((item) => (
              <div className="table-row" key={String(item._id)}>
                <div className="table-item">
                  <span className="thumb">
                    {item.images[0]?.url ? (
                      <Image
                        src={item.images[0].url}
                        alt=""
                        width={42}
                        height={42}
                        style={{ objectFit: "cover" }}
                      />
                    ) : (
                      <Search size={16} />
                    )}
                  </span>
                  <div>
                    <strong>{item.title}</strong>
                    <small>
                      {item.type} · {item.category} ·{" "}
                      {item.location?.area ?? ""}, {item.location?.city ?? ""} ·{" "}
                      {formatDistanceToNow(item.createdAt, { addSuffix: true })}
                    </small>
                  </div>
                </div>
                <div className="table-actions">
                  <span className={`status-badge status-${item.status}`}>
                    {item.status}
                  </span>
                  <ListingActions id={String(item._id)} status={item.status} />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <Search size={22} />
            <h3>No listings found</h3>
            <p>Try adjusting your search or share your first listing.</p>
            <Link
              href="/dashboard/listings/create"
              className="button button-primary"
            >
              <Plus size={14} />
              Create listing
            </Link>
          </div>
        )}
        {total > 10 && (
          <div className="pagination">
            <Link href={pageHref(Math.max(1, page - 1))} aria-label="Previous">
              ‹
            </Link>
            <span className="current">{page}</span>
            <Link href={pageHref(page + 1)} aria-label="Next">
              ›
            </Link>
          </div>
        )}
      </section>
    </>
  );
}
