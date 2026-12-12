import Image from "next/image";
import Link from "next/link";
import { CalendarDays, MapPin, PackageOpen } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

export type ItemView = {
  _id: string;
  title: string;
  description: string;
  type: "lost" | "found";
  category: string;
  status: "active" | "resolved";
  images: { url: string; publicId: string }[];
  location: { city: string; area: string; details?: string };
  dateOccurred: string;
  createdAt: string;
};
export function ItemCard({ item }: { item: ItemView }) {
  return (
    <article className="item-card">
      <Link href={`/items/${item._id}`}>
        <div className="item-image">
          {item.images?.[0]?.url ? (
            <Image
              src={item.images[0].url}
              alt={item.title}
              fill
              sizes="(max-width: 720px) 100vw, 33vw"
            />
          ) : (
            <PackageOpen size={35} strokeWidth={1.2} />
          )}
          <span className={`type-badge type-${item.type}`}>{item.type}</span>
        </div>
      </Link>
      <div className="item-body">
        <div className="item-topline">
          <span className="category-badge">{item.category}</span>
          <span className={`status-badge status-${item.status}`}>
            {item.status}
          </span>
        </div>
        <Link href={`/items/${item._id}`}>
          <h3 className="item-title">{item.title}</h3>
        </Link>
        <p className="item-description">
          {item.description.length > 90
            ? `${item.description.slice(0, 90)}…`
            : item.description}
        </p>
        <div className="item-meta">
          <span>
            <MapPin size={13} />
            {item.location.area}, {item.location.city}
          </span>
          <span>
            <CalendarDays size={13} />
            {formatDistanceToNow(new Date(item.dateOccurred), {
              addSuffix: true,
            })}
          </span>
        </div>
      </div>
    </article>
  );
}
