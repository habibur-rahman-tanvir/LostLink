import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MessageCircle, Plus, Search } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { requireUser } from "@/lib/auth-helpers";
import { connectDB } from "@/lib/db";
import Item from "@/models/Item";
import Inquiry from "@/models/Inquiry";
import { statusBadgeClass } from "@/lib/ui-classes";

export default async function DashboardPage() {
  const user = await requireUser();

  await connectDB();

  const [total, active, resolved, received, recentItems, recentInquiries] =
    await Promise.all([
      Item.countDocuments({ userId: user.id }),
      Item.countDocuments({ userId: user.id, status: "active" }),
      Item.countDocuments({ userId: user.id, status: "resolved" }),
      Inquiry.countDocuments({ receiverId: user.id }),
      Item.find({ userId: user.id }).sort({ createdAt: -1 }).limit(4).lean(),
      Inquiry.find({ receiverId: user.id })
        .sort({ createdAt: -1 })
        .limit(3)
        .populate("itemId", "title")
        .populate("senderId", "name")
        .lean(),
    ]);

  return (
    <>
      <div className="mb-6.5 flex items-center justify-between gap-3.75 [&_h1]:m-0 [&_h1]:text-[27px] [&_h1]:font-bold [&_h1]:tracking-tighter [&_p]:mt-1.75 [&_p]:mb-0 [&_p]:text-xs [&_p]:text-muted max-[720px]:flex-col max-[720px]:items-start">
        <div>
          <span className="inline-flex items-center gap-2.25 text-[11px] font-[750] uppercase tracking-[0.14em] text-accent">
            Your LostLink space
          </span>
          <h1 className="mt-2!">
            Welcome back, {user.name?.split(" ")[0] ?? "neighbor"}.
          </h1>
          <p>Here’s what’s happening with your listings.</p>
        </div>
        <Link
          className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2.25 rounded-[9px] border border-line px-4.25 text-[13px] font-[650] transition-[transform,background,border-color] duration-180 hover:-translate-y-px bg-[#286b5d] text-white hover:bg-[#1e544a]"
          href="/dashboard/listings/create"
        >
          <Plus size={15} />
          New listing
        </Link>
      </div>

      <div className="grid grid-cols-4 gap-3.25 max-[950px]:grid-cols-2 max-[720px]:gap-2.25">
        <div className="rounded-xl border border-line bg-surface p-4.25 [&_span]:text-[11px] [&_span]:text-muted [&_strong]:mt-2.5 [&_strong]:block [&_strong]:text-[26px] [&_strong]:tracking-[-0.04em] max-[720px]:p-3.25 max-[720px]:[&_strong]:text-[22px]">
          <span>Total listings</span>
          <strong>{total}</strong>
        </div>
        <div className="rounded-xl border border-line bg-surface p-4.25 [&_span]:text-[11px] [&_span]:text-muted [&_strong]:mt-2.5 [&_strong]:block [&_strong]:text-[26px] [&_strong]:tracking-[-0.04em] max-[720px]:p-3.25 max-[720px]:[&_strong]:text-[22px]">
          <span>Active listings</span>
          <strong>{active}</strong>
        </div>
        <div className="rounded-xl border border-line bg-surface p-4.25 [&_span]:text-[11px] [&_span]:text-muted [&_strong]:mt-2.5 [&_strong]:block [&_strong]:text-[26px] [&_strong]:tracking-[-0.04em] max-[720px]:p-3.25 max-[720px]:[&_strong]:text-[22px]">
          <span>Resolved</span>
          <strong>{resolved}</strong>
        </div>
        <div className="rounded-xl border border-line bg-surface p-4.25 [&_span]:text-[11px] [&_span]:text-muted [&_strong]:mt-2.5 [&_strong]:block [&_strong]:text-[26px] [&_strong]:tracking-[-0.04em] max-[720px]:p-3.25 max-[720px]:[&_strong]:text-[22px]">
          <span>Received inquiries</span>
          <strong>{received}</strong>
        </div>
      </div>

      <section className="mt-5.75 rounded-[13px] border border-line bg-surface p-4.75 [&_h2]:m-0 [&_h2]:text-[15px] [&_h2]:font-bold max-[720px]:p-3.75">
        <div className="mb-4.25 flex items-center justify-between gap-3">
          <h2>Your recent listings</h2>
          <Link
            href="/dashboard/listings"
            className="text-[11px] leading-[1.6] text-muted"
          >
            View all <ArrowRight size={13} className="align-[-2px]" />
          </Link>
        </div>
        {recentItems.length ? (
          <div className="grid">
            {recentItems.map((item) => (
              <div
                className="flex items-center justify-between gap-3.5 border-t border-line py-3.25 first:border-t-0 max-[720px]:items-start"
                key={String(item._id)}
              >
                <div className="flex min-w-0 items-center gap-2.75 [&_strong]:block [&_strong]:overflow-hidden [&_strong]:text-ellipsis [&_strong]:whitespace-nowrap [&_strong]:text-xs [&_small]:mt-1 [&_small]:block [&_small]:text-[10px] [&_small]:text-muted">
                  <span className="grid size-10.5 shrink-0 place-items-center overflow-hidden rounded-[9px] bg-soft text-accent [&_img]:h-full [&_img]:w-full [&_img]:object-cover">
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
                      {formatDistanceToNow(item.createdAt, { addSuffix: true })}
                    </small>
                  </div>
                </div>
                <span className={statusBadgeClass(item.status)}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-[15px] border border-dashed border-line bg-surface p-7 text-center text-muted [&_h3]:mt-3.5 [&_h3]:mb-1.75 [&_h3]:text-[17px] [&_h3]:font-bold [&_h3]:text-ink [&_p]:mx-auto [&_p]:mb-4.5 [&_p]:max-w-90 [&_p]:text-xs [&_p]:leading-[1.6]">
            <h3>No listings yet</h3>
            <p>Post what you lost or found to get started.</p>
            <Link
              className="inline-flex cursor-pointer items-center justify-center gap-2.25 rounded-[9px] border border-line px-3 text-xs font-[650] transition-[transform,background,border-color] duration-180 hover:-translate-y-px bg-[#286b5d] text-white hover:bg-[#1e544a] min-h-9"
              href="/dashboard/listings/create"
            >
              Post your first listing
            </Link>
          </div>
        )}
      </section>

      <section className="mt-5.75 rounded-[13px] border border-line bg-surface p-4.75 [&_h2]:m-0 [&_h2]:text-[15px] [&_h2]:font-bold max-[720px]:p-3.75">
        <div className="mb-4.25 flex items-center justify-between gap-3">
          <h2>Recent inquiries</h2>
          <Link
            href="/dashboard/inquiries"
            className="text-[11px] leading-[1.6] text-muted"
          >
            Open inbox <ArrowRight size={13} className="align-[-2px]" />
          </Link>
        </div>
        {recentInquiries.length ? (
          recentInquiries.map((inquiry) => {
            const item = inquiry.itemId as unknown as { title: string };
            const sender = inquiry.senderId as unknown as { name: string };
            return (
              <div
                className="my-2.5 rounded-xl border border-line bg-surface p-3.75 [&_p]:my-2.75 [&_p]:text-xs [&_p]:leading-[1.65] [&_p]:text-muted"
                key={String(inquiry._id)}
              >
                <div className="flex items-start justify-between gap-3 [&_strong]:text-xs [&_small]:mt-1 [&_small]:block [&_small]:text-[10px] [&_small]:text-muted max-[720px]:flex-col">
                  <div>
                    <strong>
                      {sender?.name ?? "A community member"} about{" "}
                      {item?.title ?? "your listing"}
                    </strong>
                    <small>
                      {formatDistanceToNow(inquiry.createdAt, {
                        addSuffix: true,
                      })}
                    </small>
                  </div>
                  <span className={statusBadgeClass(inquiry.status)}>
                    {inquiry.status}
                  </span>
                </div>
                <p>
                  {inquiry.message.length > 170
                    ? `${inquiry.message.slice(0, 170)}…`
                    : inquiry.message}
                </p>
              </div>
            );
          })
        ) : (
          <div className="rounded-[15px] border border-dashed border-line bg-surface p-6.25 text-center text-muted [&_h3]:mt-3.5 [&_h3]:mb-1.75 [&_h3]:text-[17px] [&_h3]:font-bold [&_h3]:text-ink [&_p]:mx-auto [&_p]:mb-4.5 [&_p]:max-w-90 [&_p]:text-xs [&_p]:leading-[1.6]">
            <MessageCircle size={22} />
            <h3>No inquiries yet</h3>
            <p>
              Messages from neighbors interested in a listing will appear here.
            </p>
          </div>
        )}
      </section>
    </>
  );
}
