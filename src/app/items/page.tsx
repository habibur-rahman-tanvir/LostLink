import type { Metadata } from "next";
import Link from "next/link";
import { Filter, Search } from "lucide-react";
import { connectDB } from "@/lib/db";
import { PAGE_SIZE, CATEGORIES } from "@/lib/constants";
import { ItemCard, type ItemView } from "@/components/items/item-card";
import Item from "@/models/Item";
export const metadata: Metadata = { title: "Browse lost and found items" };
type SearchParams = Promise<Record<string, string | string[] | undefined>>;
const first = (v: string | string[] | undefined) =>
  Array.isArray(v) ? v[0] : v;
const escapeRegex = (v: string) => v.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
export default async function BrowsePage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const q = first(params.q)?.trim() ?? "";
  const type = first(params.type) ?? "all";
  const category = first(params.category) ?? "all";
  const status = first(params.status) ?? "active";
  const location = first(params.location)?.trim() ?? "";
  const dateFrom = first(params.dateFrom) ?? "";
  const dateTo = first(params.dateTo) ?? "";
  const sort = first(params.sort) === "oldest" ? 1 : -1;
  const page = Math.max(1, Number(first(params.page)) || 1);
  const query: Record<string, unknown> = {};
  if (type === "lost" || type === "found") query.type = type;
  if (CATEGORIES.includes(category as (typeof CATEGORIES)[number]))
    query.category = category;
  if (status === "active" || status === "resolved") query.status = status;
  if (location)
    query["$or"] = [
      { "location.city": { $regex: escapeRegex(location), $options: "i" } },
      { "location.area": { $regex: escapeRegex(location), $options: "i" } },
    ];
  if (q) {
    const search = [
      { title: { $regex: escapeRegex(q), $options: "i" } },
      { description: { $regex: escapeRegex(q), $options: "i" } },
      { "location.city": { $regex: escapeRegex(q), $options: "i" } },
      { "location.area": { $regex: escapeRegex(q), $options: "i" } },
    ];
    query.$and = [
      ...(Array.isArray(query.$or) ? [{ $or: query.$or as unknown[] }] : []),
      { $or: search },
    ];
    delete query.$or;
  }
  const range: { $gte?: Date; $lt?: Date } = {};
  if (dateFrom && !Number.isNaN(Date.parse(dateFrom)))
    range.$gte = new Date(`${dateFrom}T00:00:00.000Z`);
  if (dateTo && !Number.isNaN(Date.parse(dateTo))) {
    const until = new Date(`${dateTo}T00:00:00.000Z`);
    until.setUTCDate(until.getUTCDate() + 1);
    range.$lt = until;
  }
  if (Object.keys(range).length) query.dateOccurred = range;
  let items: ItemView[] = [];
  let total = 0;
  try {
    await connectDB();
    [total, items] = await Promise.all([
      Item.countDocuments(query),
      Item.find(query)
        .sort({ createdAt: sort })
        .skip((page - 1) * PAGE_SIZE)
        .limit(PAGE_SIZE)
        .lean()
        .then((rows) =>
          rows.map((item) => ({
            _id: String(item._id),
            title: item.title,
            description: item.description,
            type: item.type,
            status: item.status,
            category: item.category,
            images: item.images,
            location: item.location ?? { city: "", area: "" },
            dateOccurred: item.dateOccurred.toISOString(),
            createdAt: item.createdAt.toISOString(),
          })),
        ),
    ]);
  } catch {
    /* Database setup instructions are in README; public shell remains usable. */
  }
  const pages = Math.ceil(total / PAGE_SIZE);
  const paramsWithoutPage = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    const value1 = first(value);
    if (value1 && key !== "page") paramsWithoutPage.set(key, value1);
  }
  return (
    <div className="container">
      <div className="page-heading">
        <span className="eyebrow">The community board</span>
        <h1>Every good thing finds a way.</h1>
        <p>
          Browse what neighbors are looking for and what they’ve found nearby.
        </p>
      </div>
      <div className="browse-layout">
        <aside className="filters">
          <h2>
            <Filter
              size={15}
              style={{
                display: "inline",
                verticalAlign: "-3px",
                marginRight: 7,
              }}
            />
            Filter listings
          </h2>
          <form action="/items" method="get">
            <div className="field">
              <label htmlFor="q">Search</label>
              <input
                id="q"
                name="q"
                placeholder="Item or keyword"
                defaultValue={q}
              />
            </div>
            <div className="field">
              <label htmlFor="type">Listing type</label>
              <select name="type" id="type" defaultValue={type}>
                <option value="all">Lost & found</option>
                <option value="lost">Lost items</option>
                <option value="found">Found items</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="category">Category</label>
              <select name="category" id="category" defaultValue={category}>
                <option value="all">All categories</option>
                {CATEGORIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="location">Location</label>
              <input
                id="location"
                name="location"
                placeholder="City or neighborhood"
                defaultValue={location}
              />
            </div>
            <div className="field">
              <label htmlFor="status">Status</label>
              <select name="status" id="status" defaultValue={status}>
                <option value="active">Active</option>
                <option value="resolved">Resolved</option>
                <option value="all">All statuses</option>
              </select>
            </div>
            <div className="profile-grid">
              <div className="field">
                <label htmlFor="dateFrom">From date</label>
                <input
                  id="dateFrom"
                  name="dateFrom"
                  type="date"
                  defaultValue={dateFrom}
                />
              </div>
              <div className="field">
                <label htmlFor="dateTo">To date</label>
                <input
                  id="dateTo"
                  name="dateTo"
                  type="date"
                  defaultValue={dateTo}
                />
              </div>
            </div>
            <div className="field">
              <label htmlFor="sort">Sort by</label>
              <select
                name="sort"
                id="sort"
                defaultValue={sort === 1 ? "oldest" : "newest"}
              >
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
              </select>
            </div>
            <button className="button button-primary" style={{ width: "100%" }}>
              <Search size={14} />
              Apply filters
            </button>
            <Link
              className="button button-quiet"
              href="/items"
              style={{ width: "100%", marginTop: 5 }}
            >
              Clear all
            </Link>
          </form>
        </aside>
        <section>
          <div className="browse-toolbar">
            <p>
              Showing{" "}
              <strong>
                {items.length ? (page - 1) * PAGE_SIZE + 1 : 0}–
                {Math.min(page * PAGE_SIZE, total)}
              </strong>{" "}
              of <strong>{total}</strong> listings
            </p>
            <Link
              href="/dashboard/listings/create"
              className="button button-primary button-small"
            >
              Post a listing
            </Link>
          </div>
          {items.length ? (
            <div className="browse-grid">
              {items.map((item) => (
                <ItemCard key={item._id} item={item} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <Search size={24} />
              <h3>No listings match these filters</h3>
              <p>
                Try broadening your search, or post a listing so the community
                can help.
              </p>
              <Link
                href="/dashboard/listings/create"
                className="button button-primary"
              >
                Share a listing
              </Link>
            </div>
          )}
          {pages > 1 && (
            <nav className="pagination" aria-label="Pagination">
              {page > 1 && (
                <Link
                  href={`/items?${paramsWithoutPage.toString()}&page=${page - 1}`}
                  aria-label="Previous page"
                >
                  ‹
                </Link>
              )}
              {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                <Link
                  key={n}
                  href={`/items?${paramsWithoutPage.toString()}&page=${n}`}
                  className={n === page ? "current" : ""}
                >
                  {n}
                </Link>
              ))}
              {page < pages && (
                <Link
                  href={`/items?${paramsWithoutPage.toString()}&page=${page + 1}`}
                  aria-label="Next page"
                >
                  ›
                </Link>
              )}
            </nav>
          )}
        </section>
      </div>
    </div>
  );
}
