import Image from "next/image";
import Link from "next/link";
import { CalendarDays, MapPin, PackageOpen } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { statusBadgeClass, typeBadgeClass } from "@/lib/ui-classes";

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
    <article className="overflow-hidden rounded-[15px] border border-line bg-surface transition-[transform,box-shadow] duration-200 hover:-translate-y-[3px] hover:shadow-[0_12px_30px_#1b3c2812]">
      <Link href={`/items/${item._id}`}>
        <div className="relative grid h-[193px] place-items-center overflow-hidden bg-[linear-gradient(135deg,#eef3ed,#e2ece4)] text-[#91a69a] [&_img]:h-full [&_img]:w-full [&_img]:object-cover max-[720px]:h-[210px]">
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
          <span className={`absolute top-[13px] left-[13px] ${typeBadgeClass(item.type)}`}>
            {item.type}
          </span>
        </div>
      </Link>
      <div className="p-4">
        <div className="flex items-center justify-between gap-2.5">
          <span className="inline-flex items-center rounded-full bg-soft px-[9px] py-[6px] text-[10px] font-[750] tracking-normal text-muted">{item.category}</span>
          <span className={statusBadgeClass(item.status)}>
            {item.status}
          </span>
        </div>
        <Link href={`/items/${item._id}`}>
          <h3 className="mt-[12px] mb-[7px] text-base font-[650] tracking-[-0.02em]">{item.title}</h3>
        </Link>
        <p className="m-0 min-h-[38px] text-xs leading-[1.6] text-muted">
          {item.description.length > 90
            ? `${item.description.slice(0, 90)}…`
            : item.description}
        </p>
        <div className="mt-4 flex flex-wrap gap-[14px] border-t border-line pt-[13px] text-[11px] text-muted [&_span]:inline-flex [&_span]:items-center [&_span]:gap-[5px]">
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
