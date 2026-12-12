import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, MapPin, ShieldCheck } from "lucide-react";
import { format } from "date-fns";
import { connectDB } from "@/lib/db";
import Item from "@/models/Item";
import { ItemCard, type ItemView } from "@/components/items/item-card";
import { ImageGallery } from "@/components/items/image-gallery";
import { InquiryForm } from "@/components/forms/inquiry-form";
import { getCurrentUser } from "@/lib/auth-helpers";

type Params = Promise<{ id: string }>;
type Detail = Omit<ItemView, "_id"> & {
  userId: { _id: { toString(): string }; name: string; avatar?: string };
  dateOccurred: Date;
  location: { city: string; area: string; details?: string };
};

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  try {
    const { id } = await params;
    if (!/^[a-f\d]{24}$/i.test(id)) return { title: "Listing" };
    await connectDB();
    const item = await Item.findById(id).select("title").lean();
    return { title: item?.title ?? "Listing" };
  } catch {
    return { title: "Listing" };
  }
}

export default async function ItemDetailPage({ params }: { params: Params }) {
  const { id } = await params;
  if (!/^[a-f\d]{24}$/i.test(id)) notFound();
  await connectDB();
  const raw = await Item.findById(id)
    .populate("userId", "name avatar createdAt")
    .lean();
  if (!raw) notFound();
  const item = raw as unknown as Detail;
  const owner = {
    name: item.userId?.name ?? "Community member",
    avatar: item.userId?.avatar ?? "",
    id: item.userId?._id.toString() ?? "",
  };
  const oppositeType = item.type === "lost" ? "found" : "lost";
  const city = item.location.city;
  const preferredQuery = Item.find()
    .where("status")
    .equals("active")
    .where("type")
    .equals(oppositeType)
    .where("category")
    .equals(item.category);
  if (city)
    preferredQuery
      .where("location.city")
      .regex(
        new RegExp(`^${city.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "i"),
      );
  let matches = (await preferredQuery.sort({ createdAt: -1 }).limit(6).lean())
    .filter((entry) => String(entry._id) !== String(raw._id))
    .slice(0, 3);
  if (matches.length < 3 && city) {
    const nearbyQuery = Item.find()
      .where("status")
      .equals("active")
      .where("type")
      .equals(oppositeType);
    nearbyQuery
      .where("location.city")
      .regex(
        new RegExp(`^${city.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "i"),
      );
    const nearby = (
      await nearbyQuery.sort({ createdAt: -1 }).limit(6).lean()
    ).filter(
      (entry) =>
        String(entry._id) !== String(raw._id) &&
        !matches.some((existing) => String(existing._id) === String(entry._id)),
    );
    matches = [...matches, ...nearby].slice(0, 3);
  }
  if (matches.length < 3) {
    const fallbackQuery = Item.find()
      .where("status")
      .equals("active")
      .where("type")
      .equals(oppositeType);
    if (item.category) fallbackQuery.where("category").equals(item.category);
    const fallback = (
      await fallbackQuery.sort({ createdAt: -1 }).limit(6).lean()
    )
      .filter((entry) => String(entry._id) !== String(raw._id))
      .slice(0, 3 - matches.length);
    matches = [
      ...matches,
      ...fallback.filter(
        (entry) =>
          !matches.some(
            (existing) => String(existing._id) === String(entry._id),
          ),
      ),
    ];
  }
  const potential: ItemView[] = matches.map((row) => ({
    _id: String(row._id),
    title: row.title,
    description: row.description,
    type: row.type,
    status: row.status,
    category: row.category,
    images: row.images,
    location: row.location ?? { city: "", area: "" },
    dateOccurred: row.dateOccurred.toISOString(),
    createdAt: row.createdAt.toISOString(),
  }));
  const current = await getCurrentUser();
  const isOwner = current?.id === owner.id;

  return (
    <div className="container">
      <div style={{ paddingTop: 25 }}>
        <Link href="/items" className="form-note">
          <ArrowLeft
            size={13}
            style={{ verticalAlign: "-2px", marginRight: 5 }}
          />
          Back to listings
        </Link>
      </div>
      <section className="detail-layout">
        <div>
          <ImageGallery images={item.images} title={item.title} />
          <div className="dashboard-panel" style={{ marginTop: 17 }}>
            <h3 style={{ fontSize: 14, marginTop: 0 }}>About this listing</h3>
            <p
              style={{
                fontSize: 13,
                lineHeight: 1.8,
                color: "var(--muted)",
                whiteSpace: "pre-wrap",
              }}
            >
              {item.description}
            </p>
          </div>
        </div>
        <div className="detail-content">
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <span className={`type-badge type-${item.type}`}>{item.type}</span>
            <span className={`status-badge status-${item.status}`}>
              {item.status}
            </span>
          </div>
          <h1>{item.title}</h1>
          <div className="detail-meta">
            <span>
              <MapPin size={14} />
              {item.location.area}, {item.location.city}
            </span>
            <span>
              <CalendarDays size={14} />
              {item.type === "lost" ? "Lost" : "Found"} on{" "}
              {format(item.dateOccurred, "MMM d, yyyy")}
            </span>
            <span>
              Posted {format(new Date(item.createdAt), "MMM d, yyyy")}
            </span>
          </div>
          <span className="category-badge">{item.category}</span>
          <div className="detail-box">
            <h3>Posted by</h3>
            <div className="table-item">
              <span className="thumb">
                {owner.avatar ? (
                  <Image
                    src={owner.avatar}
                    alt=""
                    width={42}
                    height={42}
                    style={{ objectFit: "cover" }}
                  />
                ) : (
                  owner.name.slice(0, 1).toUpperCase()
                )}
              </span>
              <div>
                <strong>{owner.name}</strong>
                <small>Community member</small>
              </div>
            </div>
            <p
              style={{
                display: "flex",
                gap: 6,
                alignItems: "center",
                fontSize: 10,
                marginBottom: 0,
              }}
            >
              <ShieldCheck size={14} color="var(--accent)" />
              Your contact details stay private.
            </p>
          </div>
          {item.status === "active" && (
            <div className="detail-box">
              <h3>Think this could be yours?</h3>
              {isOwner ? (
                <Link
                  href={`/dashboard/listings/${id}/edit`}
                  className="button button-primary"
                >
                  Manage your listing
                </Link>
              ) : (
                <InquiryForm itemId={id} ownerId={owner.id} />
              )}
            </div>
          )}
          {item.status === "resolved" && (
            <div className="detail-box">
              <h3>This item has found its way home.</h3>
              <p style={{ fontSize: 11, color: "var(--muted)" }}>
                This listing is marked resolved and is no longer accepting
                inquiries.
              </p>
            </div>
          )}
        </div>
      </section>
      {potential.length > 0 && (
        <section className="section" style={{ paddingTop: 8 }}>
          <div className="section-head">
            <div>
              <span className="eyebrow">Worth a closer look</span>
              <h2 className="section-title">Potential matches</h2>
              <p className="section-desc">
                These active {oppositeType} listings share a category or
                location. They’re suggestions, not confirmed matches.
              </p>
            </div>
          </div>
          <div className="item-grid">
            {potential.map((match) => (
              <ItemCard key={match._id} item={match} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
