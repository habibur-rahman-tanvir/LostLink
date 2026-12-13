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
    <div className="mx-auto w-[min(1160px,calc(100%_-_48px))] max-[720px]:w-[min(calc(100%_-_34px),_560px)]">
      <div className="pt-12 pb-6 max-[720px]:pt-[34px] max-[720px]:pb-5 [&_h1]:my-[10px] [&_h1]:text-[42px] [&_h1]:font-bold [&_h1]:tracking-[-0.06em] [&_p]:m-0 [&_p]:text-sm [&_p]:leading-[1.7] [&_p]:text-muted max-[720px]:[&_h1]:text-[35px]">
        <span className="inline-flex items-center gap-[9px] text-[11px] font-[750] uppercase tracking-[0.14em] text-accent">The community board</span>
        <h1>Every good thing finds a way.</h1>
        <p>
          Browse what neighbors are looking for and what they’ve found nearby.
        </p>
      </div>
      <div className="grid grid-cols-[230px_minmax(0,1fr)] gap-[30px] pb-[65px] max-[720px]:grid-cols-1 max-[720px]:gap-[17px]">
        <aside className="h-max rounded-[14px] border border-line bg-surface p-[18px] max-[720px]:grid max-[720px]:grid-cols-2 max-[720px]:gap-x-[10px] max-[720px]:gap-y-0 max-[720px]:[&_h2]:col-span-2 max-[720px]:[&>form]:col-span-2 [&_h2]:mb-[18px] [&_h2]:text-sm [&_h2]:font-bold">
          <h2>
            <Filter
              size={15}
              className="mr-[7px] inline align-[-3px]"
            />
            Filter listings
          </h2>
          <form action="/items" method="get">
            <div className="mb-[15px] grid gap-[7px] [&_label]:text-[11px] [&_label]:font-[650] [&_input]:min-h-[42px] [&_input]:w-full [&_input]:rounded-lg [&_input]:border [&_input]:border-line [&_input]:bg-bg [&_input]:px-3 [&_input]:py-[10px] [&_input]:text-xs [&_input]:text-ink [&_input]:outline-none [&_input:focus]:border-[#73a995] [&_input:focus]:shadow-[0_0_0_3px_#73a99520] [&_select]:min-h-[42px] [&_select]:w-full [&_select]:rounded-lg [&_select]:border [&_select]:border-line [&_select]:bg-bg [&_select]:px-3 [&_select]:py-[10px] [&_select]:text-xs [&_select]:text-ink [&_select]:outline-none [&_select:focus]:border-[#73a995] [&_select:focus]:shadow-[0_0_0_3px_#73a99520] [&_textarea]:min-h-[112px] [&_textarea]:w-full [&_textarea]:resize-y [&_textarea]:rounded-lg [&_textarea]:border [&_textarea]:border-line [&_textarea]:bg-bg [&_textarea]:px-3 [&_textarea]:py-[10px] [&_textarea]:text-xs [&_textarea]:text-ink [&_textarea]:outline-none [&_textarea:focus]:border-[#73a995] [&_textarea:focus]:shadow-[0_0_0_3px_#73a99520]">
              <label htmlFor="q">Search</label>
              <input
                id="q"
                name="q"
                placeholder="Item or keyword"
                defaultValue={q}
              />
            </div>
            <div className="mb-[15px] grid gap-[7px] [&_label]:text-[11px] [&_label]:font-[650] [&_input]:min-h-[42px] [&_input]:w-full [&_input]:rounded-lg [&_input]:border [&_input]:border-line [&_input]:bg-bg [&_input]:px-3 [&_input]:py-[10px] [&_input]:text-xs [&_input]:text-ink [&_input]:outline-none [&_input:focus]:border-[#73a995] [&_input:focus]:shadow-[0_0_0_3px_#73a99520] [&_select]:min-h-[42px] [&_select]:w-full [&_select]:rounded-lg [&_select]:border [&_select]:border-line [&_select]:bg-bg [&_select]:px-3 [&_select]:py-[10px] [&_select]:text-xs [&_select]:text-ink [&_select]:outline-none [&_select:focus]:border-[#73a995] [&_select:focus]:shadow-[0_0_0_3px_#73a99520] [&_textarea]:min-h-[112px] [&_textarea]:w-full [&_textarea]:resize-y [&_textarea]:rounded-lg [&_textarea]:border [&_textarea]:border-line [&_textarea]:bg-bg [&_textarea]:px-3 [&_textarea]:py-[10px] [&_textarea]:text-xs [&_textarea]:text-ink [&_textarea]:outline-none [&_textarea:focus]:border-[#73a995] [&_textarea:focus]:shadow-[0_0_0_3px_#73a99520]">
              <label htmlFor="type">Listing type</label>
              <select name="type" id="type" defaultValue={type}>
                <option value="all">Lost & found</option>
                <option value="lost">Lost items</option>
                <option value="found">Found items</option>
              </select>
            </div>
            <div className="mb-[15px] grid gap-[7px] [&_label]:text-[11px] [&_label]:font-[650] [&_input]:min-h-[42px] [&_input]:w-full [&_input]:rounded-lg [&_input]:border [&_input]:border-line [&_input]:bg-bg [&_input]:px-3 [&_input]:py-[10px] [&_input]:text-xs [&_input]:text-ink [&_input]:outline-none [&_input:focus]:border-[#73a995] [&_input:focus]:shadow-[0_0_0_3px_#73a99520] [&_select]:min-h-[42px] [&_select]:w-full [&_select]:rounded-lg [&_select]:border [&_select]:border-line [&_select]:bg-bg [&_select]:px-3 [&_select]:py-[10px] [&_select]:text-xs [&_select]:text-ink [&_select]:outline-none [&_select:focus]:border-[#73a995] [&_select:focus]:shadow-[0_0_0_3px_#73a99520] [&_textarea]:min-h-[112px] [&_textarea]:w-full [&_textarea]:resize-y [&_textarea]:rounded-lg [&_textarea]:border [&_textarea]:border-line [&_textarea]:bg-bg [&_textarea]:px-3 [&_textarea]:py-[10px] [&_textarea]:text-xs [&_textarea]:text-ink [&_textarea]:outline-none [&_textarea:focus]:border-[#73a995] [&_textarea:focus]:shadow-[0_0_0_3px_#73a99520]">
              <label htmlFor="category">Category</label>
              <select name="category" id="category" defaultValue={category}>
                <option value="all">All categories</option>
                {CATEGORIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="mb-[15px] grid gap-[7px] [&_label]:text-[11px] [&_label]:font-[650] [&_input]:min-h-[42px] [&_input]:w-full [&_input]:rounded-lg [&_input]:border [&_input]:border-line [&_input]:bg-bg [&_input]:px-3 [&_input]:py-[10px] [&_input]:text-xs [&_input]:text-ink [&_input]:outline-none [&_input:focus]:border-[#73a995] [&_input:focus]:shadow-[0_0_0_3px_#73a99520] [&_select]:min-h-[42px] [&_select]:w-full [&_select]:rounded-lg [&_select]:border [&_select]:border-line [&_select]:bg-bg [&_select]:px-3 [&_select]:py-[10px] [&_select]:text-xs [&_select]:text-ink [&_select]:outline-none [&_select:focus]:border-[#73a995] [&_select:focus]:shadow-[0_0_0_3px_#73a99520] [&_textarea]:min-h-[112px] [&_textarea]:w-full [&_textarea]:resize-y [&_textarea]:rounded-lg [&_textarea]:border [&_textarea]:border-line [&_textarea]:bg-bg [&_textarea]:px-3 [&_textarea]:py-[10px] [&_textarea]:text-xs [&_textarea]:text-ink [&_textarea]:outline-none [&_textarea:focus]:border-[#73a995] [&_textarea:focus]:shadow-[0_0_0_3px_#73a99520]">
              <label htmlFor="location">Location</label>
              <input
                id="location"
                name="location"
                placeholder="City or neighborhood"
                defaultValue={location}
              />
            </div>
            <div className="mb-[15px] grid gap-[7px] [&_label]:text-[11px] [&_label]:font-[650] [&_input]:min-h-[42px] [&_input]:w-full [&_input]:rounded-lg [&_input]:border [&_input]:border-line [&_input]:bg-bg [&_input]:px-3 [&_input]:py-[10px] [&_input]:text-xs [&_input]:text-ink [&_input]:outline-none [&_input:focus]:border-[#73a995] [&_input:focus]:shadow-[0_0_0_3px_#73a99520] [&_select]:min-h-[42px] [&_select]:w-full [&_select]:rounded-lg [&_select]:border [&_select]:border-line [&_select]:bg-bg [&_select]:px-3 [&_select]:py-[10px] [&_select]:text-xs [&_select]:text-ink [&_select]:outline-none [&_select:focus]:border-[#73a995] [&_select:focus]:shadow-[0_0_0_3px_#73a99520] [&_textarea]:min-h-[112px] [&_textarea]:w-full [&_textarea]:resize-y [&_textarea]:rounded-lg [&_textarea]:border [&_textarea]:border-line [&_textarea]:bg-bg [&_textarea]:px-3 [&_textarea]:py-[10px] [&_textarea]:text-xs [&_textarea]:text-ink [&_textarea]:outline-none [&_textarea:focus]:border-[#73a995] [&_textarea:focus]:shadow-[0_0_0_3px_#73a99520]">
              <label htmlFor="status">Status</label>
              <select name="status" id="status" defaultValue={status}>
                <option value="active">Active</option>
                <option value="resolved">Resolved</option>
                <option value="all">All statuses</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-4 max-[720px]:grid-cols-1">
              <div className="mb-[15px] grid gap-[7px] [&_label]:text-[11px] [&_label]:font-[650] [&_input]:min-h-[42px] [&_input]:w-full [&_input]:rounded-lg [&_input]:border [&_input]:border-line [&_input]:bg-bg [&_input]:px-3 [&_input]:py-[10px] [&_input]:text-xs [&_input]:text-ink [&_input]:outline-none [&_input:focus]:border-[#73a995] [&_input:focus]:shadow-[0_0_0_3px_#73a99520] [&_select]:min-h-[42px] [&_select]:w-full [&_select]:rounded-lg [&_select]:border [&_select]:border-line [&_select]:bg-bg [&_select]:px-3 [&_select]:py-[10px] [&_select]:text-xs [&_select]:text-ink [&_select]:outline-none [&_select:focus]:border-[#73a995] [&_select:focus]:shadow-[0_0_0_3px_#73a99520] [&_textarea]:min-h-[112px] [&_textarea]:w-full [&_textarea]:resize-y [&_textarea]:rounded-lg [&_textarea]:border [&_textarea]:border-line [&_textarea]:bg-bg [&_textarea]:px-3 [&_textarea]:py-[10px] [&_textarea]:text-xs [&_textarea]:text-ink [&_textarea]:outline-none [&_textarea:focus]:border-[#73a995] [&_textarea:focus]:shadow-[0_0_0_3px_#73a99520]">
                <label htmlFor="dateFrom">From date</label>
                <input
                  id="dateFrom"
                  name="dateFrom"
                  type="date"
                  defaultValue={dateFrom}
                />
              </div>
              <div className="mb-[15px] grid gap-[7px] [&_label]:text-[11px] [&_label]:font-[650] [&_input]:min-h-[42px] [&_input]:w-full [&_input]:rounded-lg [&_input]:border [&_input]:border-line [&_input]:bg-bg [&_input]:px-3 [&_input]:py-[10px] [&_input]:text-xs [&_input]:text-ink [&_input]:outline-none [&_input:focus]:border-[#73a995] [&_input:focus]:shadow-[0_0_0_3px_#73a99520] [&_select]:min-h-[42px] [&_select]:w-full [&_select]:rounded-lg [&_select]:border [&_select]:border-line [&_select]:bg-bg [&_select]:px-3 [&_select]:py-[10px] [&_select]:text-xs [&_select]:text-ink [&_select]:outline-none [&_select:focus]:border-[#73a995] [&_select:focus]:shadow-[0_0_0_3px_#73a99520] [&_textarea]:min-h-[112px] [&_textarea]:w-full [&_textarea]:resize-y [&_textarea]:rounded-lg [&_textarea]:border [&_textarea]:border-line [&_textarea]:bg-bg [&_textarea]:px-3 [&_textarea]:py-[10px] [&_textarea]:text-xs [&_textarea]:text-ink [&_textarea]:outline-none [&_textarea:focus]:border-[#73a995] [&_textarea:focus]:shadow-[0_0_0_3px_#73a99520]">
                <label htmlFor="dateTo">To date</label>
                <input
                  id="dateTo"
                  name="dateTo"
                  type="date"
                  defaultValue={dateTo}
                />
              </div>
            </div>
            <div className="mb-[15px] grid gap-[7px] [&_label]:text-[11px] [&_label]:font-[650] [&_input]:min-h-[42px] [&_input]:w-full [&_input]:rounded-lg [&_input]:border [&_input]:border-line [&_input]:bg-bg [&_input]:px-3 [&_input]:py-[10px] [&_input]:text-xs [&_input]:text-ink [&_input]:outline-none [&_input:focus]:border-[#73a995] [&_input:focus]:shadow-[0_0_0_3px_#73a99520] [&_select]:min-h-[42px] [&_select]:w-full [&_select]:rounded-lg [&_select]:border [&_select]:border-line [&_select]:bg-bg [&_select]:px-3 [&_select]:py-[10px] [&_select]:text-xs [&_select]:text-ink [&_select]:outline-none [&_select:focus]:border-[#73a995] [&_select:focus]:shadow-[0_0_0_3px_#73a99520] [&_textarea]:min-h-[112px] [&_textarea]:w-full [&_textarea]:resize-y [&_textarea]:rounded-lg [&_textarea]:border [&_textarea]:border-line [&_textarea]:bg-bg [&_textarea]:px-3 [&_textarea]:py-[10px] [&_textarea]:text-xs [&_textarea]:text-ink [&_textarea]:outline-none [&_textarea:focus]:border-[#73a995] [&_textarea:focus]:shadow-[0_0_0_3px_#73a99520]">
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
            <button className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-[9px] rounded-[9px] border border-line px-[17px] text-[13px] font-[650] transition-[transform,background,border-color] duration-[180ms] hover:-translate-y-px border-[#286b5d] bg-[#286b5d] text-white hover:bg-[#1e544a]">
              <Search size={14} />
              Apply filters
            </button>
            <Link
              className="mt-[5px] inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-[9px] rounded-[9px] border border-transparent bg-transparent px-[17px] text-[13px] font-[650] text-muted transition-[transform,background,border-color] duration-[180ms] hover:-translate-y-px"
              href="/items"
            >
              Clear all
            </Link>
          </form>
        </aside>
        <section>
          <div className="mb-4 flex items-center justify-between gap-4 [&_p]:my-[1em] [&_p]:text-xs [&_p]:text-muted [&_select]:rounded-lg [&_select]:border [&_select]:border-line [&_select]:bg-surface [&_select]:p-[9px] [&_select]:text-xs [&_select]:text-ink max-[720px]:items-start">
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
              className="inline-flex cursor-pointer items-center justify-center gap-[9px] rounded-[9px] border border-line px-3 text-xs font-[650] transition-[transform,background,border-color] duration-[180ms] hover:-translate-y-px border-[#286b5d] bg-[#286b5d] text-white hover:bg-[#1e544a] min-h-9 px-3 text-xs"
            >
              Post a listing
            </Link>
          </div>
          {items.length ? (
            <div className="grid grid-cols-3 gap-[14px] max-[950px]:grid-cols-2 max-[720px]:grid-cols-1">
              {items.map((item) => (
                <ItemCard key={item._id} item={item} />
              ))}
            </div>
          ) : (
            <div className="rounded-[15px] border border-dashed border-line bg-surface px-6 py-[52px] text-center text-muted [&_h3]:mt-[14px] [&_h3]:mb-[7px] [&_h3]:text-[17px] [&_h3]:font-bold [&_h3]:text-ink [&_p]:mx-auto [&_p]:mb-[18px] [&_p]:max-w-[360px] [&_p]:text-xs [&_p]:leading-[1.6]">
              <Search size={24} />
              <h3>No listings match these filters</h3>
              <p>
                Try broadening your search, or post a listing so the community
                can help.
              </p>
              <Link
                href="/dashboard/listings/create"
                className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-[9px] rounded-[9px] border border-line px-[17px] text-[13px] font-[650] transition-[transform,background,border-color] duration-[180ms] hover:-translate-y-px border-[#286b5d] bg-[#286b5d] text-white hover:bg-[#1e544a]"
              >
                Share a listing
              </Link>
            </div>
          )}
          {pages > 1 && (
            <nav className="my-7 flex items-center justify-center gap-2 [&_a]:grid [&_a]:size-[35px] [&_a]:min-w-[35px] [&_a]:place-items-center [&_a]:rounded-lg [&_a]:border [&_a]:border-line [&_a]:bg-surface [&_a]:text-xs [&_span]:grid [&_span]:size-[35px] [&_span]:min-w-[35px] [&_span]:place-items-center [&_span]:rounded-lg [&_span]:border [&_span]:border-line [&_span]:bg-surface [&_span]:text-xs max-[720px]:my-5" aria-label="Pagination">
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
                  className={
                    n === page ? "!border-accent !bg-accent !text-white" : ""
                  }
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
