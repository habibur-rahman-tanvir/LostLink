import Link from "next/link";
import { Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto min-h-[55vh] w-[min(1160px,calc(100%-48px))] py-20 max-[720px]:w-[min(calc(100%-34px),560px)]">
      <div className="rounded-[15px] border border-dashed border-line bg-surface px-6 py-13 text-center text-muted [&_h3]:mt-3.5 [&_h3]:mb-1.75 [&_h3]:text-[17px] [&_h3]:font-bold [&_h3]:text-ink [&_p]:mx-auto [&_p]:mb-4.5 [&_p]:max-w-90 [&_p]:text-xs [&_p]:leading-[1.6]">
        <Search size={26} />
        <h3>We couldn’t find that page</h3>
        <p>
          The link may have changed, or the listing has already been taken down.
        </p>
        <Link
          href="/items"
          className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2.25 rounded-[9px] border border-line px-4.25 text-[13px] font-[650] transition-[transform,background,border-color] duration-180 hover:-translate-y-px bg-[#286b5d] text-white hover:bg-[#1e544a]"
        >
          Browse listings
        </Link>
      </div>
    </div>
  );
}
