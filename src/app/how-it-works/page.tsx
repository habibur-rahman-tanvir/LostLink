import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  FilePlus2,
  HeartHandshake,
  MessageCircle,
  Search,
  ShieldCheck,
} from "lucide-react";

export const metadata: Metadata = { title: "How LostLink works" };

const steps = [
  {
    icon: FilePlus2,
    no: "01",
    title: "Share what happened",
    text: "Lost something? Found something? Start with the basics: what it is, a few identifying details, and where it happened. A clear photo helps, but is always optional.",
  },
  {
    icon: Search,
    no: "02",
    title: "Look for a connection",
    text: "Search the community board by item, category, and location. LostLink also surfaces active reports in the other category that share a place or type.",
  },
  {
    icon: MessageCircle,
    no: "03",
    title: "Reach out privately",
    text: "Think you’ve found the right listing? Send the poster a note through LostLink. Your email and other private details aren’t shared on public listings.",
  },
  {
    icon: HeartHandshake,
    no: "04",
    title: "Bring it back together",
    text: "Coordinate a safe handoff directly with the other community member. Once the item is back where it belongs, mark the listing resolved.",
  },
];

export default function HowItWorksPage() {
  return (
    <div className="mx-auto w-[min(1160px,calc(100%-48px))] max-[720px]:w-[min(calc(100%-34px),560px)]">
      <div className="mx-auto max-w-195 pt-13.75 pb-7.5 [&>h1]:my-2.5 [&>h1]:mb-4.5 [&>h1]:text-[46px] [&>h1]:font-bold [&>h1]:tracking-[-0.06em] [&>p]:my-[1em] [&>p]:text-sm [&>p]:leading-[1.85] [&>p]:text-muted max-[720px]:pt-8.75 max-[720px]:pb-3.75 max-[720px]:[&>h1]:text-[38px]">
        <span className="inline-flex items-center gap-2.25 text-[11px] font-[750] uppercase tracking-[0.14em] text-accent">
          A simple path to a happy ending
        </span>

        <h1>Good neighbors make all the difference.</h1>

        <p>
          LostLink helps everyday people reconnect the things that make everyday
          life work. Here’s how to get started, whether you’re looking for
          something or helping someone else find it.
        </p>

        <div className="my-8.25 grid grid-cols-2 gap-3.5 max-[720px]:grid-cols-1">
          {steps.map((step) => (
            <article
              className="rounded-[13px] border border-line bg-surface p-4.5 [&_h3]:mt-3.5 [&_h3]:mb-1.75 [&_h3]:text-sm [&_h3]:font-bold [&_p]:m-0 [&_p]:text-xs [&_p]:leading-[1.7] [&_p]:text-muted"
              key={step.no}
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-[750] tracking-[0.12em] text-accent">
                  {step.no} / 04
                </span>
                <span className="m-0 grid size-10.75 place-items-center rounded-[13px] bg-mint text-accent">
                  <step.icon size={19} />
                </span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>

        <section className="mt-5.75 rounded-[13px] border border-line bg-surface p-4.75 [&_h2]:m-0 [&_h2]:text-[15px] [&_h2]:font-bold max-[720px]:p-3.75">
          <h2 className="mt-0 text-base!">A few thoughtful reminders</h2>
          <p className="my-[1em] text-xs leading-[1.8] text-muted">
            <ShieldCheck
              size={15}
              className="mr-1.5 inline align-[-3px] text-accent"
            />
            Keep personal details like your home address and phone number out of
            public descriptions. Use private inquiries to coordinate, and choose
            a public place for handoffs when you can.
          </p>
          <p className="my-[1em] text-[11px] leading-[1.6] text-muted">
            <Check
              size={14}
              className="mr-1.5 inline align-[-3px] text-accent"
            />
            If it’s yours, a small detail only you would know can help the
            finder confirm.
          </p>
        </section>

        <div className="relative mt-7 flex items-center justify-between gap-7 overflow-hidden rounded-[22px] bg-[#244f45] px-12 py-11 text-white after:absolute after:-top-37.5 after:right-[17%] after:size-75 after:rounded-full after:border after:border-[#ffffff19] after:shadow-[0_0_0_35px_#ffffff09,0_0_0_72px_#ffffff07] max-[720px]:flex-col max-[720px]:items-start max-[720px]:px-6 max-[720px]:py-7.5 [&_h2]:relative [&_h2]:z-1 [&_h2]:mb-2.25 [&_h2]:text-[31px] [&_h2]:font-bold [&_h2]:tracking-tighter [&_p]:relative [&_p]:z-1 [&_p]:m-0 [&_p]:text-[13px] [&_p]:text-[#d0e2da] max-[720px]:[&_h2]:text-[26px]">
          <div>
            <h2>Ready to bring something home?</h2>
            <p>Start by browsing active listings in your community.</p>
          </div>
          <Link
            href="/items"
            className="relative z-1 inline-flex min-h-11 cursor-pointer items-center justify-center gap-2.25 whitespace-nowrap rounded-[9px] border border-[#e5efaa] bg-[#e5efaa] px-4.25 text-[13px] font-[650] text-[#21443b] transition-[transform,background,border-color] duration-180 hover:-translate-y-px"
          >
            Browse items <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
}
