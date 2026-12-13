import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Plus, Search } from "lucide-react";
import { requireUser } from "@/lib/auth-helpers";
import { connectDB } from "@/lib/db";
import Item from "@/models/Item";
import { ListingActions } from "@/components/dashboard/listing-actions";
import { formatDistanceToNow } from "date-fns";
import { statusBadgeClass } from "@/lib/ui-classes";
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
      <div className="mb-[26px] flex items-center justify-between gap-[15px] [&_h1]:m-0 [&_h1]:text-[27px] [&_h1]:font-bold [&_h1]:tracking-[-0.05em] [&_p]:mt-[7px] [&_p]:mb-0 [&_p]:text-xs [&_p]:text-muted max-[720px]:flex-col max-[720px]:items-start">
        <div>
          <span className="inline-flex items-center gap-[9px] text-[11px] font-[750] uppercase tracking-[0.14em] text-accent">Your posts</span>
          <h1 className="!mt-2">My listings</h1>
          <p>Keep your posts up to date and mark reunions when they happen.</p>
        </div>
        <Link
          className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-[9px] rounded-[9px] border border-line px-[17px] text-[13px] font-[650] transition-[transform,background,border-color] duration-[180ms] hover:-translate-y-px border-[#286b5d] bg-[#286b5d] text-white hover:bg-[#1e544a]"
          href="/dashboard/listings/create"
        >
          <Plus size={15} />
          New listing
        </Link>
      </div>
      <form method="get" className="mb-[18px] flex flex-wrap gap-2">
        <input
          className="min-h-[42px] w-full max-w-[230px] rounded-lg border border-line bg-bg px-3 py-[10px] text-xs text-ink outline-none focus:border-[#73a995] focus:shadow-[0_0_0_3px_#73a99520]"
          name="q"
          defaultValue={q}
          placeholder="Search your listings"
        />
        <select
          className="min-h-[42px] w-full max-w-[150px] rounded-lg border border-line bg-bg px-3 py-[10px] text-xs text-ink outline-none focus:border-[#73a995] focus:shadow-[0_0_0_3px_#73a99520]"
          name="type"
          defaultValue={type ?? "all"}
        >
          <option value="all">All types</option>
          <option value="lost">Lost</option>
          <option value="found">Found</option>
        </select>
        <select
          className="min-h-[42px] w-full max-w-[150px] rounded-lg border border-line bg-bg px-3 py-[10px] text-xs text-ink outline-none focus:border-[#73a995] focus:shadow-[0_0_0_3px_#73a99520]"
          name="status"
          defaultValue={status ?? "all"}
        >
          <option value="all">All statuses</option>
          <option value="active">Active</option>
          <option value="resolved">Resolved</option>
        </select>
        <button className="inline-flex cursor-pointer items-center justify-center gap-[9px] rounded-[9px] border border-line px-3 text-xs font-[650] transition-[transform,background,border-color] duration-[180ms] hover:-translate-y-px bg-surface text-ink min-h-9 px-3 text-xs">
          <Search size={13} />
          Filter
        </button>
      </form>
      <section className="mt-0 rounded-[13px] border border-line bg-surface p-[19px] [&_h2]:m-0 [&_h2]:text-[15px] [&_h2]:font-bold max-[720px]:p-[15px]">
        <div className="mb-[17px] flex items-center justify-between gap-3">
          <h2>
            {total} {total === 1 ? "listing" : "listings"}
          </h2>
        </div>
        {items.length ? (
          <div className="grid">
            {items.map((item) => (
              <div className="flex items-center justify-between gap-[14px] border-t border-line py-[13px] first:border-t-0 max-[720px]:items-start" key={String(item._id)}>
                <div className="flex min-w-0 items-center gap-[11px] [&_strong]:block [&_strong]:overflow-hidden [&_strong]:text-ellipsis [&_strong]:whitespace-nowrap [&_strong]:text-xs [&_small]:mt-1 [&_small]:block [&_small]:text-[10px] [&_small]:text-muted">
                  <span className="grid size-[42px] shrink-0 place-items-center overflow-hidden rounded-[9px] bg-soft text-accent [&_img]:h-full [&_img]:w-full [&_img]:object-cover">
                    {item.images[0]?.url ? (
                      <Image
                        src={item.images[0].url}
                        alt=""
                        width={42}
                        height={42}
                        className="object-cover"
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
                <div className="flex flex-wrap items-center gap-[6px] max-[720px]:justify-end">
                  <span className={statusBadgeClass(item.status)}>
                    {item.status}
                  </span>
                  <ListingActions id={String(item._id)} status={item.status} />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-[15px] border border-dashed border-line bg-surface px-6 py-[52px] text-center text-muted [&_h3]:mt-[14px] [&_h3]:mb-[7px] [&_h3]:text-[17px] [&_h3]:font-bold [&_h3]:text-ink [&_p]:mx-auto [&_p]:mb-[18px] [&_p]:max-w-[360px] [&_p]:text-xs [&_p]:leading-[1.6]">
            <Search size={22} />
            <h3>No listings found</h3>
            <p>Try adjusting your search or share your first listing.</p>
            <Link
              href="/dashboard/listings/create"
              className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-[9px] rounded-[9px] border border-line px-[17px] text-[13px] font-[650] transition-[transform,background,border-color] duration-[180ms] hover:-translate-y-px border-[#286b5d] bg-[#286b5d] text-white hover:bg-[#1e544a]"
            >
              <Plus size={14} />
              Create listing
            </Link>
          </div>
        )}
        {total > 10 && (
          <div className="my-7 flex items-center justify-center gap-2 [&_a]:grid [&_a]:size-[35px] [&_a]:min-w-[35px] [&_a]:place-items-center [&_a]:rounded-lg [&_a]:border [&_a]:border-line [&_a]:bg-surface [&_a]:text-xs [&_span]:grid [&_span]:size-[35px] [&_span]:min-w-[35px] [&_span]:place-items-center [&_span]:rounded-lg [&_span]:border [&_span]:border-line [&_span]:bg-surface [&_span]:text-xs max-[720px]:my-5">
            <Link href={pageHref(Math.max(1, page - 1))} aria-label="Previous">
              ‹
            </Link>
            <span className="!border-accent !bg-accent !text-white">{page}</span>
            <Link href={pageHref(page + 1)} aria-label="Next">
              ›
            </Link>
          </div>
        )}
      </section>
    </>
  );
}
