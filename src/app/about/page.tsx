import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, HandHeart, MapPin, Sparkles } from "lucide-react";
export const metadata: Metadata = { title: "About LostLink" };
export default function AboutPage() {
  return (
    <div className="mx-auto w-[min(1160px,calc(100%_-_48px))] max-[720px]:w-[min(calc(100%_-_34px),_560px)]">
      <div className="mx-auto max-w-[780px] pt-[55px] pb-[30px] [&>h1]:my-[10px] [&>h1]:mb-[18px] [&>h1]:text-[46px] [&>h1]:font-bold [&>h1]:tracking-[-0.06em] [&>p]:my-[1em] [&>p]:text-sm [&>p]:leading-[1.85] [&>p]:text-muted max-[720px]:pt-[35px] max-[720px]:pb-[15px] max-[720px]:[&>h1]:text-[38px]">
        <span className="inline-flex items-center gap-[9px] text-[11px] font-[750] uppercase tracking-[0.14em] text-accent">About LostLink</span>
        <h1>A little more care, right where we live.</h1>
        <p>
          LostLink is a community lost and found platform built around a simple
          belief: when people look out for each other, more things find their
          way home.
        </p>
        <p>
          Every day, someone leaves a favorite scarf on the bus, finds a set of
          keys on the sidewalk, or discovers a wallet tucked under a cafe table.
          These moments are small, but the worry they bring can feel big. We
          make it easier to share the details, see what others have found, and
          make a connection.
        </p>
        <div className="my-[33px] grid grid-cols-3 gap-[14px] max-[720px]:grid-cols-1">
          <article className="rounded-[13px] border border-line bg-surface p-[18px] [&_h3]:mt-[14px] [&_h3]:mb-[7px] [&_h3]:text-sm [&_h3]:font-bold [&_p]:m-0 [&_p]:text-xs [&_p]:leading-[1.7] [&_p]:text-muted">
            <span className="mt-0 mb-[19px] grid size-[43px] place-items-center rounded-[13px] bg-mint text-accent">
              <HandHeart size={20} />
            </span>
            <h3>People before platform</h3>
            <p>
              LostLink is here to make it easier for neighbors to help
              neighbors, one thoughtful message at a time.
            </p>
          </article>
          <article className="rounded-[13px] border border-line bg-surface p-[18px] [&_h3]:mt-[14px] [&_h3]:mb-[7px] [&_h3]:text-sm [&_h3]:font-bold [&_p]:m-0 [&_p]:text-xs [&_p]:leading-[1.7] [&_p]:text-muted">
            <span className="mt-0 mb-[19px] grid size-[43px] place-items-center rounded-[13px] bg-mint text-accent">
              <MapPin size={20} />
            </span>
            <h3>Rooted in community</h3>
            <p>
              Location and useful details help a listing reach people who are in
              the right place to make a difference.
            </p>
          </article>
          <article className="rounded-[13px] border border-line bg-surface p-[18px] [&_h3]:mt-[14px] [&_h3]:mb-[7px] [&_h3]:text-sm [&_h3]:font-bold [&_p]:m-0 [&_p]:text-xs [&_p]:leading-[1.7] [&_p]:text-muted">
            <span className="mt-0 mb-[19px] grid size-[43px] place-items-center rounded-[13px] bg-mint text-accent">
              <Sparkles size={20} />
            </span>
            <h3>Little reunions matter</h3>
            <p>
              A returned key, a favorite book, a family photo. Every item back
              home is a small win worth celebrating.
            </p>
          </article>
        </div>
        <p>
          LostLink keeps public listings focused on the item and the place.
          Contact details aren’t shown publicly, and inquiries stay between the
          people involved.
        </p>
        <div className="relative mt-7 flex items-center justify-between gap-7 overflow-hidden rounded-[22px] bg-[#244f45] px-12 py-11 text-white after:absolute after:top-[-150px] after:right-[17%] after:size-[300px] after:rounded-full after:border after:border-[#ffffff19] after:shadow-[0_0_0_35px_#ffffff09,0_0_0_72px_#ffffff07] max-[720px]:flex-col max-[720px]:items-start max-[720px]:px-6 max-[720px]:py-[30px] [&_h2]:relative [&_h2]:z-[1] [&_h2]:mb-[9px] [&_h2]:text-[31px] [&_h2]:font-bold [&_h2]:tracking-[-0.05em] [&_p]:relative [&_p]:z-[1] [&_p]:m-0 [&_p]:text-[13px] [&_p]:text-[#d0e2da] max-[720px]:[&_h2]:text-[26px]">
          <div>
            <h2>Look out for your neighbors.</h2>
            <p>Join LostLink or browse what’s been shared around you.</p>
          </div>
          <Link href="/register" className="relative z-[1] inline-flex min-h-11 cursor-pointer items-center justify-center gap-[9px] whitespace-nowrap rounded-[9px] border border-[#e5efaa] bg-[#e5efaa] px-[17px] text-[13px] font-[650] text-[#21443b] transition-[transform,background,border-color] duration-[180ms] hover:-translate-y-px">
            Join the community <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
}
