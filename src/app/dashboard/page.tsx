import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MessageCircle, Plus, Search } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { requireUser } from "@/lib/auth-helpers";
import { connectDB } from "@/lib/db";
import Item from "@/models/Item";
import Inquiry from "@/models/Inquiry";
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
      <div className="dash-heading">
        <div>
          <span className="eyebrow">Your LostLink space</span>
          <h1 style={{ marginTop: 8 }}>
            Welcome back, {user.name?.split(" ")[0] ?? "neighbor"}.
          </h1>
          <p>Here’s what’s happening with your listings.</p>
        </div>
        <Link
          className="button button-primary"
          href="/dashboard/listings/create"
        >
          <Plus size={15} />
          New listing
        </Link>
      </div>
      <div className="dashboard-stats">
        <div className="dashboard-stat">
          <span>Total listings</span>
          <strong>{total}</strong>
        </div>
        <div className="dashboard-stat">
          <span>Active listings</span>
          <strong>{active}</strong>
        </div>
        <div className="dashboard-stat">
          <span>Resolved</span>
          <strong>{resolved}</strong>
        </div>
        <div className="dashboard-stat">
          <span>Received inquiries</span>
          <strong>{received}</strong>
        </div>
      </div>
      <section className="dashboard-panel">
        <div className="panel-head">
          <h2>Your recent listings</h2>
          <Link href="/dashboard/listings" className="form-note">
            View all <ArrowRight size={13} style={{ verticalAlign: "-2px" }} />
          </Link>
        </div>
        {recentItems.length ? (
          <div className="table-list">
            {recentItems.map((item) => (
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
                      {formatDistanceToNow(item.createdAt, { addSuffix: true })}
                    </small>
                  </div>
                </div>
                <span className={`status-badge status-${item.status}`}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state" style={{ padding: 28 }}>
            <h3>No listings yet</h3>
            <p>Post what you lost or found to get started.</p>
            <Link
              className="button button-primary button-small"
              href="/dashboard/listings/create"
            >
              Post your first listing
            </Link>
          </div>
        )}
      </section>
      <section className="dashboard-panel">
        <div className="panel-head">
          <h2>Recent inquiries</h2>
          <Link href="/dashboard/inquiries" className="form-note">
            Open inbox{" "}
            <ArrowRight size={13} style={{ verticalAlign: "-2px" }} />
          </Link>
        </div>
        {recentInquiries.length ? (
          recentInquiries.map((inquiry) => {
            const item = inquiry.itemId as unknown as { title: string };
            const sender = inquiry.senderId as unknown as { name: string };
            return (
              <div className="inquiry-card" key={String(inquiry._id)}>
                <div className="inquiry-top">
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
                  <span
                    className={`status-badge ${inquiry.status === "closed" ? "status-resolved" : "status-active"}`}
                  >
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
          <div className="empty-state" style={{ padding: 25 }}>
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
