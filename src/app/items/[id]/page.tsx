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
import { statusBadgeClass, typeBadgeClass } from "@/lib/ui-classes";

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
    <div className="mx-auto w-[min(1160px,calc(100%_-_48px))] max-[720px]:w-[min(calc(100%_-_34px),_560px)]">
      <div className="pt-[25px]">
        <Link href="/items" className="text-[11px] leading-[1.6] text-muted">
          <ArrowLeft
            size={13}
            className="mr-[5px] align-[-2px]"
          />
          Back to listings
        </Link>
      </div>
      <section className="grid grid-cols-[1fr_0.85fr] gap-[37px] pt-[38px] pb-[60px] max-[720px]:grid-cols-1 max-[720px]:gap-5 max-[720px]:py-[22px] max-[720px]:pb-[38px]">
        <div>
          <ImageGallery images={item.images} title={item.title} />
          <div className="mt-[17px] rounded-[13px] border border-line bg-surface p-[19px] max-[720px]:p-[15px]">
            <h3 className="mt-0 mb-3 text-sm font-normal">About this listing</h3>
            <p className="whitespace-pre-wrap text-[13px] leading-[1.8] text-muted">
              {item.description}
            </p>
          </div>
        </div>
        <div className="[&_h1]:mt-[15px] [&_h1]:mb-[13px] [&_h1]:text-[36px] [&_h1]:font-bold [&_h1]:leading-[1.07] [&_h1]:tracking-[-0.055em] [&_p]:my-[1em] [&_p]:text-[13px] [&_p]:leading-[1.8] [&_p]:text-muted max-[720px]:[&_h1]:text-[31px]">
          <div className="flex items-center gap-2">
            <span className={typeBadgeClass(item.type)}>{item.type}</span>
            <span className={statusBadgeClass(item.status)}>
              {item.status}
            </span>
          </div>
          <h1>{item.title}</h1>
          <div className="mt-[17px] mb-[21px] flex flex-wrap gap-[15px] text-[11px] text-muted">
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
          <span className="inline-flex items-center rounded-full bg-soft px-[9px] py-[6px] text-[10px] font-[750] tracking-normal text-muted">{item.category}</span>
          <div className="mt-5 rounded-[13px] border border-line bg-surface p-[17px] [&_h3]:mb-3 [&_h3]:text-[13px] [&_h3]:font-bold">
            <h3>Posted by</h3>
            <div className="flex min-w-0 items-center gap-[11px] [&_strong]:block [&_strong]:overflow-hidden [&_strong]:text-ellipsis [&_strong]:whitespace-nowrap [&_strong]:text-xs [&_small]:mt-1 [&_small]:block [&_small]:text-[10px] [&_small]:text-muted">
              <span className="grid size-[42px] shrink-0 place-items-center overflow-hidden rounded-[9px] bg-soft text-accent [&_img]:h-full [&_img]:w-full [&_img]:object-cover">
                {owner.avatar ? (
                  <Image
                    src={owner.avatar}
                    alt=""
                    width={42}
                    height={42}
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
            <p className="!mb-0 flex items-center gap-[6px] !text-[10px]">
              <ShieldCheck size={14} color="var(--accent)" />
              Your contact details stay private.
            </p>
          </div>
          {item.status === "active" && (
            <div className="mt-5 rounded-[13px] border border-line bg-surface p-[17px] [&_h3]:mb-3 [&_h3]:text-[13px] [&_h3]:font-bold">
              <h3>Think this could be yours?</h3>
              {isOwner ? (
              <Link
                  href={`/dashboard/listings/${id}/edit`}
                  className="mt-[9px] inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-[9px] rounded-[9px] border border-line px-[17px] text-[13px] font-[650] transition-[transform,background,border-color] duration-[180ms] hover:-translate-y-px border-[#286b5d] bg-[#286b5d] text-white hover:bg-[#1e544a]"
                >
                  Manage your listing
                </Link>
              ) : (
                <InquiryForm itemId={id} ownerId={owner.id} />
              )}
            </div>
          )}
          {item.status === "resolved" && (
            <div className="mt-5 rounded-[13px] border border-line bg-surface p-[17px] [&_h3]:mb-3 [&_h3]:text-[13px] [&_h3]:font-bold">
              <h3>This item has found its way home.</h3>
              <p className="!text-[11px] text-muted">
                This listing is marked resolved and is no longer accepting
                inquiries.
              </p>
            </div>
          )}
        </div>
      </section>
      {potential.length > 0 && (
        <section className="pt-2 pb-[86px] max-[720px]:pb-[58px]">
          <div className="mb-[29px] flex items-end justify-between gap-5 max-[720px]:flex-col max-[720px]:items-start ">
            <div>
              <span className="inline-flex items-center gap-[9px] text-[11px] font-[750] uppercase tracking-[0.14em] text-accent">Worth a closer look</span>
              <h2 className="mt-[11px] text-[clamp(29px,3.3vw,39px)] leading-[1.1] font-[650] tracking-[-0.05em]">Potential matches</h2>
              <p className="mt-[10px] mb-[1em] max-w-[480px] text-[13px] leading-[1.65] text-muted">
                These active {oppositeType} listings share a category or
                location. They’re suggestions, not confirmed matches.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-[19px] max-[720px]:grid-cols-1">
            {potential.map((match) => (
              <ItemCard key={match._id} item={match} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
