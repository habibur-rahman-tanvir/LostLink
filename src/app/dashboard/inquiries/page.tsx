import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { requireUser } from "@/lib/auth-helpers";
import { connectDB } from "@/lib/db";
import Inquiry from "@/models/Inquiry";
import { InquiryActions } from "@/components/dashboard/inquiry-actions";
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
      <div className="dash-heading">
        <div>
          <span className="eyebrow">Your conversations</span>
          <h1 style={{ marginTop: 8 }}>Inquiries</h1>
          <p>
            Talk through possible matches, while keeping your details private.
          </p>
        </div>
      </div>
      <div
        style={{
          display: "flex",
          gap: 7,
          borderBottom: "1px solid var(--line)",
          marginBottom: 18,
        }}
      >
        <Link
          className="button button-small"
          href="?tab=received"
          style={{
            background: tab === "received" ? "var(--mint)" : "transparent",
            borderColor: tab === "received" ? "var(--mint)" : "transparent",
            color: tab === "received" ? "var(--accent)" : "var(--muted)",
          }}
        >
          Received
        </Link>
        <Link
          className="button button-small"
          href="?tab=sent"
          style={{
            background: tab === "sent" ? "var(--mint)" : "transparent",
            borderColor: tab === "sent" ? "var(--mint)" : "transparent",
            color: tab === "sent" ? "var(--accent)" : "var(--muted)",
          }}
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
            <article key={String(inquiry._id)} className="inquiry-card">
              <div className="inquiry-top">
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
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  <span className={`type-badge type-${item?.type ?? "lost"}`}>
                    {item?.type ?? "item"}
                  </span>
                  <span
                    className={`status-badge ${inquiry.status === "closed" ? "status-resolved" : inquiry.status === "pending" ? "status-active" : "category-badge"}`}
                  >
                    {inquiry.status}
                  </span>
                </div>
              </div>
              <p>{inquiry.message}</p>
              <Link
                className="form-note"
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
        <div className="empty-state">
          <MessageCircle size={24} />
          <h3>No {tab} inquiries yet</h3>
          <p>
            {tab === "received"
              ? "Messages about your listings will land here when neighbors reach out."
              : "When you contact a listing owner, your conversation will appear here."}
          </p>
          {tab === "sent" && (
            <Link href="/items" className="button button-primary">
              Browse listings
            </Link>
          )}
        </div>
      )}
    </>
  );
}
