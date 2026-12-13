import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { requireUser } from "@/lib/auth-helpers";
import { connectDB } from "@/lib/db";
import Inquiry from "@/models/Inquiry";
import { InquiryActions } from "@/components/dashboard/inquiry-actions";
import { badgeBaseClass, categoryBadgeClass, typeBadgeClass } from "@/lib/ui-classes";
export const metadata: Metadata = { title: "Your inquiries" };
type SP = Promise<Record<string, string | string[] | undefined>>;
export default async function InquiriesPage({
  searchParams,
}: {
  searchParams: SP;
}) {
  const user = await requireUser();
  const params = await searchParams;
  const tab =
    (Array.isArray(params.tab) ? params.tab[0] : params.tab) === "sent"
      ? "sent"
      : "received";
  await connectDB();
  const filter =
    tab === "received" ? { receiverId: user.id } : { senderId: user.id };
  const inquiries = await Inquiry.find(filter)
    .sort({ createdAt: -1 })
    .populate("itemId", "title type status")
    .populate(tab === "received" ? "senderId" : "receiverId", "name")
    .lean();
  return (
    <>
      <div className="mb-[26px] flex items-center justify-between gap-[15px] [&_h1]:m-0 [&_h1]:text-[27px] [&_h1]:font-bold [&_h1]:tracking-[-0.05em] [&_p]:mt-[7px] [&_p]:mb-0 [&_p]:text-xs [&_p]:text-muted max-[720px]:flex-col max-[720px]:items-start">
        <div>
          <span className="inline-flex items-center gap-[9px] text-[11px] font-[750] uppercase tracking-[0.14em] text-accent">Your conversations</span>
          <h1 className="!mt-2">Inquiries</h1>
          <p>
            Talk through possible matches, while keeping your details private.
          </p>
        </div>
      </div>
      <div className="mb-[18px] flex gap-[7px] border-b border-line">
        <Link
          className={`inline-flex min-h-9 cursor-pointer items-center justify-center gap-[9px] rounded-[9px] border px-3 text-xs font-[650] transition-[transform,background,border-color] duration-[180ms] hover:-translate-y-px ${tab === "received" ? "border-mint bg-mint text-accent" : "border-transparent bg-transparent text-muted"}`}
          href="?tab=received"
        >
          Received
        </Link>
        <Link
          className={`inline-flex min-h-9 cursor-pointer items-center justify-center gap-[9px] rounded-[9px] border px-3 text-xs font-[650] transition-[transform,background,border-color] duration-[180ms] hover:-translate-y-px ${tab === "sent" ? "border-mint bg-mint text-accent" : "border-transparent bg-transparent text-muted"}`}
          href="?tab=sent"
        >
          Sent
        </Link>
      </div>
      {inquiries.length ? (
        inquiries.map((inquiry) => {
          const item = inquiry.itemId as unknown as {
            title: string;
            type: string;
            status: string;
          };
          const person = (tab === "received"
            ? inquiry.senderId
            : inquiry.receiverId) as unknown as { name: string };
          return (
            <article key={String(inquiry._id)} className="my-[10px] rounded-xl border border-line bg-surface p-[15px] [&_p]:my-[11px] [&_p]:text-xs [&_p]:leading-[1.65] [&_p]:text-muted">
              <div className="flex items-start justify-between gap-3 [&_strong]:text-xs [&_small]:mt-1 [&_small]:block [&_small]:text-[10px] [&_small]:text-muted max-[720px]:flex-col">
                <div>
                  <strong>{item?.title ?? "Listing unavailable"}</strong>
                  <small>
                    {tab === "received"
                      ? `From ${person?.name ?? "a community member"}`
                      : `To ${person?.name ?? "the listing owner"}`}{" "}
                    ·{" "}
                    {formatDistanceToNow(inquiry.createdAt, {
                      addSuffix: true,
                    })}
                  </small>
                </div>
                <div className="flex flex-wrap gap-[6px]">
                  <span className={typeBadgeClass(item?.type ?? "lost")}>
                    {item?.type ?? "item"}
                  </span>
                  <span
                    className={
                      inquiry.status === "closed"
                        ? badgeBaseClass + " bg-[#e8ebea] text-[#65716b]"
                        : inquiry.status === "pending"
                          ? badgeBaseClass + " bg-[#e1f0e5] text-[#326c4b]"
                          : categoryBadgeClass
                    }
                  >
                    {inquiry.status}
                  </span>
                </div>
              </div>
              <p>{inquiry.message}</p>
              <Link
                className="text-[11px] leading-[1.6] text-muted"
                href={`/items/${String((inquiry.itemId as { _id?: unknown })?._id ?? "")}`}
              >
                View listing
              </Link>
              {tab === "received" && (
                <InquiryActions
                  id={String(inquiry._id)}
                  status={inquiry.status}
                />
              )}
            </article>
          );
        })
      ) : (
        <div className="rounded-[15px] border border-dashed border-line bg-surface px-6 py-[52px] text-center text-muted [&_h3]:mt-[14px] [&_h3]:mb-[7px] [&_h3]:text-[17px] [&_h3]:font-bold [&_h3]:text-ink [&_p]:mx-auto [&_p]:mb-[18px] [&_p]:max-w-[360px] [&_p]:text-xs [&_p]:leading-[1.6]">
          <MessageCircle size={24} />
          <h3>No {tab} inquiries yet</h3>
          <p>
            {tab === "received"
              ? "Messages about your listings will land here when neighbors reach out."
              : "When you contact a listing owner, your conversation will appear here."}
          </p>
          {tab === "sent" && (
            <Link href="/items" className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-[9px] rounded-[9px] border border-line px-[17px] text-[13px] font-[650] transition-[transform,background,border-color] duration-[180ms] hover:-translate-y-px border-[#286b5d] bg-[#286b5d] text-white hover:bg-[#1e544a]">
              Browse listings
            </Link>
          )}
        </div>
      )}
    </>
  );
}
