import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Backpack,
  BookOpen,
  Check,
  CircleHelp,
  FileText,
  KeyRound,
  MapPin,
  PawPrint,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wallet,
  Watch,
} from "lucide-react";
import { connectDB } from "@/lib/db";
import Item from "@/models/Item";
import User from "@/models/User";
import { ItemCard, type ItemView } from "@/components/items/item-card";
import { CATEGORIES } from "@/lib/constants";

const iconMap = [
  Smartphone,
  FileText,
  Wallet,
  Backpack,
  Watch,
  KeyRound,
  Sparkles,
  BookOpen,
  PawPrint,
  CircleHelp,
];

async function getHomeData() {
  try {
    await connectDB();
    const [total, resolved, active, members, lostRaw, foundRaw] =
      await Promise.all([
        Item.countDocuments(),
        Item.countDocuments({ status: "resolved" }),
        Item.countDocuments({ status: "active" }),
        User.countDocuments(),
        Item.find({ type: "lost" }).sort({ createdAt: -1 }).limit(3).lean(),
        Item.find({ type: "found" }).sort({ createdAt: -1 }).limit(3).lean(),
      ]);
    const serialize = (item: (typeof lostRaw)[number]): ItemView => ({
      _id: String(item._id),
      title: item.title,
      description: item.description,
      type: item.type,
      category: item.category,
      status: item.status,
      images: item.images,
      location: item.location ?? { city: "", area: "" },
      dateOccurred: item.dateOccurred.toISOString(),
      createdAt: item.createdAt.toISOString(),
    });
    return {
      available: true,
      total,
      resolved,
      active,
      members,
      lost: lostRaw.map(serialize),
      found: foundRaw.map(serialize),
    };
  } catch {
    return {
      available: false,
      total: 0,
      resolved: 0,
      active: 0,
      members: 0,
      lost: [] as ItemView[],
      found: [] as ItemView[],
    };
  }
}

export default async function HomePage() {
  const data = await getHomeData();

  return (
    <>
      <section className="overflow-hidden py-[70px] max-[720px]:pt-[46px] max-[720px]:pb-[42px]">
        <div className="mx-auto w-[min(1160px,calc(100%_-_48px))] max-[720px]:w-[min(calc(100%_-_34px),_560px)] grid grid-cols-[1.08fr_0.92fr] items-center gap-[50px] max-[950px]:gap-7 max-[720px]:grid-cols-1">
          <div>
            <span className="inline-flex items-center gap-[9px] text-[11px] font-[750] uppercase tracking-[0.14em] text-accent">
              <i className="size-[7px] rounded-full bg-[#79a98a] shadow-[0_0_0_4px_#e0eee4]" />{" "}
              A better way to find your way back
            </span>
            <h1 className="mt-[23px] mb-[22px] max-w-[660px] text-[clamp(48px,6vw,74px)] font-[650] leading-[0.99] tracking-[-0.065em] max-[720px]:mt-[17px] max-[720px]:mb-[17px] max-[720px]:text-[clamp(46px,12vw,65px)] [&_em]:font-[Georgia,serif] [&_em]:font-medium [&_em]:text-accent">
              Lost something?
              <br />
              <em>Let’s bring it home.</em>
            </h1>
            <p className="my-[1em] max-w-[500px] text-base leading-[1.75] text-muted max-[720px]:text-sm">
              Good things have a way of finding their way back. Tell your
              community what’s missing, or help a neighbor reconnect with what
              matters.
            </p>
            <div className="mt-[29px] mb-[30px] flex flex-wrap gap-[11px]">
              <Link
                className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-[9px] rounded-[9px] border border-line px-[17px] text-[13px] font-[650] transition-[transform,background,border-color] duration-[180ms] hover:-translate-y-px border-[#286b5d] bg-[#286b5d] text-white hover:bg-[#1e544a]"
                href="/dashboard/listings/create"
              >
                Report an item <ArrowRight size={15} />
              </Link>
              <Link
                className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-[9px] rounded-[9px] border border-line px-[17px] text-[13px] font-[650] transition-[transform,background,border-color] duration-[180ms] hover:-translate-y-px bg-surface text-ink"
                href="/items"
              >
                Browse found items <ArrowUpRight size={14} />
              </Link>
            </div>
            <form
              className="flex max-w-[460px] items-center gap-2.5 rounded-[11px] border border-line bg-surface py-[7px] pr-[7px] pl-[14px] shadow-[0_6px_20px_#203b2910] [&_input]:min-w-0 [&_input]:flex-1 [&_input]:border-0 [&_input]:bg-transparent [&_input]:text-[13px] [&_input]:text-ink [&_input]:outline-none"
              action="/items"
            >
              <Search size={17} color="var(--muted)" />
              <input
                name="q"
                placeholder="Search wallets, keys, places..."
                aria-label="Search listings"
              />
              <button
                className="inline-flex cursor-pointer items-center justify-center gap-[9px] rounded-[9px] border border-line px-3 text-xs font-[650] transition-[transform,background,border-color] duration-[180ms] hover:-translate-y-px border-[#286b5d] bg-[#286b5d] text-white hover:bg-[#1e544a] min-h-9 px-3 text-xs"
                type="submit"
              >
                Search
              </button>
            </form>
            <div className="mt-6 flex items-center gap-[9px] text-[11px] text-muted">
              <div className="mr-1 flex [&_span]:-ml-[5px] [&_span]:grid [&_span]:size-[25px] [&_span]:place-items-center [&_span]:rounded-full [&_span]:border-2 [&_span]:border-bg [&_span]:bg-[#d6a28b] [&_span]:text-[9px] [&_span]:font-bold [&_span]:text-white [&_span:first-child]:ml-0 [&_span:first-child]:bg-[#728ca1] [&_span:nth-child(2)]:bg-[#638e80] [&_span:nth-child(3)]:bg-[#c6ad6f]">
                <span>J</span>
                <span>A</span>
                <span>M</span>
                <span>S</span>
              </div>
              <span>A thoughtful community, looking out for each other.</span>
            </div>
          </div>
          <div
            className="isolate relative min-h-[435px] overflow-hidden rounded-[28px] bg-[#e7eee8] dark:bg-[#243731] max-[950px]:min-h-[380px] max-[720px]:mt-1 max-[720px]:min-h-[330px]"
            aria-label="Illustration of a map with two location pins"
          >
            <div className="absolute inset-0 opacity-[0.37] [mask-image:linear-gradient(135deg,black,transparent_82%)] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:42px_42px]" />
            <div className="absolute top-[65px] left-[85px] size-[310px] rounded-full border border-[#94b9a4] before:absolute before:inset-[31px] before:rounded-full before:border before:border-[#a6c8b5] after:absolute after:inset-[70px] after:rounded-full after:border after:border-[#a6c8b5] max-[950px]:left-10 max-[720px]:top-7 max-[720px]:left-[calc(50%_-_125px)] max-[720px]:size-[250px]" />
            <div className="absolute top-[143px] left-[104px] h-[190px] w-[260px] rotate-[18deg] rounded-[50%] border-[3px] border-dashed border-t-[#7ea890] border-l-[#7ea890] border-r-transparent border-b-transparent max-[950px]:left-[60px] max-[720px]:top-[100px] max-[720px]:left-[calc(50%_-_104px)] max-[720px]:h-[145px] max-[720px]:w-[208px]" />
            <div className="absolute grid size-[54px] rotate-[-45deg] place-items-center rounded-[20px_20px_20px_6px] bg-[#286b5d] text-white shadow-[0_12px_24px_#21584630] [&_svg]:rotate-45 top-[108px] left-[90px] max-[720px]:top-[72px] max-[720px]:left-[calc(50%_-_125px)]">
              <MapPin size={22} />
            </div>
            <div className="absolute grid size-[54px] rotate-[-45deg] place-items-center rounded-[20px_20px_20px_6px] bg-[#286b5d] text-white shadow-[0_12px_24px_#21584630] [&_svg]:rotate-45 top-[245px] right-[95px] bg-[#dd8e61] max-[950px]:right-[55px] max-[720px]:top-[204px] max-[720px]:right-[calc(50%_-_124px)]">
              <MapPin size={22} />
            </div>
            <div className="absolute bottom-[25px] left-6 flex items-center gap-[11px] rounded-[13px] bg-surface px-[14px] py-3 shadow-[0_12px_35px_#28443620] [&_strong]:block [&_strong]:text-xs [&_small]:text-[10px] [&_small]:text-muted max-[720px]:bottom-[13px] max-[720px]:left-[13px]">
              <div className="grid size-[37px] place-items-center rounded-[11px] bg-[#e5f2e9] text-[#286b5d]">
                <Check size={17} />
              </div>
              <div>
                <strong>It found its way back</strong>
                <small>One more happy reunion</small>
              </div>
            </div>
            <div className="absolute right-[22px] bottom-[22px] min-w-[190px] rounded-[13px] border border-[#ffffff90] bg-surface px-[17px] py-[14px] shadow-[0_15px_35px_#28443618] [&_strong]:mb-1 [&_strong]:block [&_strong]:text-xs [&_span]:text-[11px] [&_span]:text-muted max-[720px]:right-3 max-[720px]:bottom-[13px] max-[720px]:min-w-[150px] max-[720px]:p-[11px]">
              <strong>A little closer already</strong>
              <span>Community connections in motion</span>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line py-[26px]">
        <div className="mx-auto w-[min(1160px,calc(100%_-_48px))] max-[720px]:w-[min(calc(100%_-_34px),_560px)] grid grid-cols-4 max-[720px]:grid-cols-2 max-[720px]:gap-y-[18px]">
          <div className="border-r border-line px-[23px] py-[3px] first:pl-0 last:border-0 [&_strong]:block [&_strong]:text-[28px] [&_strong]:font-[650] [&_strong]:tracking-[-0.04em] [&_span]:mt-1 [&_span]:block [&_span]:text-xs [&_span]:text-muted max-[720px]:border-r-0 max-[720px]:px-[13px] max-[720px]:py-[3px] max-[720px]:[&:nth-child(odd)]:border-r max-[720px]:[&:nth-child(odd)]:border-line max-[720px]:[&:nth-child(odd)]:pl-0 max-[720px]:[&:nth-child(even)]:pl-[17px] max-[720px]:[&_strong]:text-2xl">
            <strong>
              {data.available ? data.total.toLocaleString() : "—"}
            </strong>
            <span>Items shared</span>
          </div>
          <div className="border-r border-line px-[23px] py-[3px] first:pl-0 last:border-0 [&_strong]:block [&_strong]:text-[28px] [&_strong]:font-[650] [&_strong]:tracking-[-0.04em] [&_span]:mt-1 [&_span]:block [&_span]:text-xs [&_span]:text-muted max-[720px]:border-r-0 max-[720px]:px-[13px] max-[720px]:py-[3px] max-[720px]:[&:nth-child(odd)]:border-r max-[720px]:[&:nth-child(odd)]:border-line max-[720px]:[&:nth-child(odd)]:pl-0 max-[720px]:[&:nth-child(even)]:pl-[17px] max-[720px]:[&_strong]:text-2xl">
            <strong>
              {data.available ? data.resolved.toLocaleString() : "—"}
            </strong>
            <span>Happy reunions</span>
          </div>
          <div className="border-r border-line px-[23px] py-[3px] first:pl-0 last:border-0 [&_strong]:block [&_strong]:text-[28px] [&_strong]:font-[650] [&_strong]:tracking-[-0.04em] [&_span]:mt-1 [&_span]:block [&_span]:text-xs [&_span]:text-muted max-[720px]:border-r-0 max-[720px]:px-[13px] max-[720px]:py-[3px] max-[720px]:[&:nth-child(odd)]:border-r max-[720px]:[&:nth-child(odd)]:border-line max-[720px]:[&:nth-child(odd)]:pl-0 max-[720px]:[&:nth-child(even)]:pl-[17px] max-[720px]:[&_strong]:text-2xl">
            <strong>
              {data.available ? data.active.toLocaleString() : "—"}
            </strong>
            <span>Still looking</span>
          </div>
          <div className="border-r border-line px-[23px] py-[3px] first:pl-0 last:border-0 [&_strong]:block [&_strong]:text-[28px] [&_strong]:font-[650] [&_strong]:tracking-[-0.04em] [&_span]:mt-1 [&_span]:block [&_span]:text-xs [&_span]:text-muted max-[720px]:border-r-0 max-[720px]:px-[13px] max-[720px]:py-[3px] max-[720px]:[&:nth-child(odd)]:border-r max-[720px]:[&:nth-child(odd)]:border-line max-[720px]:[&:nth-child(odd)]:pl-0 max-[720px]:[&:nth-child(even)]:pl-[17px] max-[720px]:[&_strong]:text-2xl">
            <strong>
              {data.available ? data.members.toLocaleString() : "—"}
            </strong>
            <span>Good neighbors</span>
          </div>
        </div>
      </section>

      <section className="py-[86px] max-[720px]:py-[58px]">
        <div className="mx-auto w-[min(1160px,calc(100%_-_48px))] max-[720px]:w-[min(calc(100%_-_34px),_560px)]">
          <div className="mb-[29px] flex items-end justify-between gap-5 max-[720px]:flex-col max-[720px]:items-start ">
            <div>
              <span className="inline-flex items-center gap-[9px] text-[11px] font-[750] uppercase tracking-[0.14em] text-accent">
                A community that cares
              </span>
              <h2 className="mt-[11px] text-[clamp(29px,3.3vw,39px)] leading-[1.1] font-[650] tracking-[-0.05em]">
                Still looking
              </h2>
              <p className="mt-[10px] mb-[1em] max-w-[480px] text-[13px] leading-[1.65] text-muted">
                The latest things neighbors hope to find again.
              </p>
            </div>
            <Link
              href="/items?type=lost"
              className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-[9px] rounded-[9px] border border-line px-[17px] text-[13px] font-[650] transition-[transform,background,border-color] duration-[180ms] hover:-translate-y-px bg-surface text-ink"
            >
              Browse lost items <ArrowRight size={14} />
            </Link>
          </div>
          {data.lost.length ? (
            <div className="grid grid-cols-3 gap-[19px] max-[720px]:grid-cols-1">
              {data.lost.map((item) => (
                <ItemCard key={item._id} item={item} />
              ))}
            </div>
          ) : (
            <div className="rounded-[15px] border border-dashed border-line bg-surface p-[30px] text-center text-muted [&_h3]:mt-[14px] [&_h3]:mb-[7px] [&_h3]:text-[17px] [&_h3]:font-bold [&_h3]:text-ink [&_p]:mx-auto [&_p]:mb-[18px] [&_p]:max-w-[360px] [&_p]:text-xs [&_p]:leading-[1.6]">
              <h3>No active lost reports yet</h3>
              <p>
                {data.available
                  ? "Share a lost item to help your neighbors keep an eye out."
                  : "Listings will appear here when the community starts sharing."}
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="py-[86px] max-[720px]:py-[58px] bg-soft">
        <div className="mx-auto w-[min(1160px,calc(100%_-_48px))] max-[720px]:w-[min(calc(100%_-_34px),_560px)]">
          <div className="mb-[29px] flex items-end justify-between gap-5 max-[720px]:flex-col max-[720px]:items-start ">
            <div>
              <span className="inline-flex items-center gap-[9px] text-[11px] font-[750] uppercase tracking-[0.14em] text-accent">
                Spotted and picked up
              </span>
              <h2 className="mt-[11px] text-[clamp(29px,3.3vw,39px)] leading-[1.1] font-[650] tracking-[-0.05em]">
                Found by neighbors
              </h2>
              <p className="mt-[10px] mb-[1em] max-w-[480px] text-[13px] leading-[1.65] text-muted">
                A few things their owners may already be looking for.
              </p>
            </div>
            <Link
              href="/items?type=found"
              className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-[9px] rounded-[9px] border border-line px-[17px] text-[13px] font-[650] transition-[transform,background,border-color] duration-[180ms] hover:-translate-y-px bg-surface text-ink"
            >
              Browse found items <ArrowRight size={14} />
            </Link>
          </div>
          {data.found.length ? (
            <div className="grid grid-cols-3 gap-[19px] max-[720px]:grid-cols-1">
              {data.found.map((item) => (
                <ItemCard key={item._id} item={item} />
              ))}
            </div>
          ) : (
            <div className="rounded-[15px] border border-dashed border-line bg-surface p-[30px] text-center text-muted [&_h3]:mt-[14px] [&_h3]:mb-[7px] [&_h3]:text-[17px] [&_h3]:font-bold [&_h3]:text-ink [&_p]:mx-auto [&_p]:mb-[18px] [&_p]:max-w-[360px] [&_p]:text-xs [&_p]:leading-[1.6]">
              <h3>No found items yet</h3>
              <p>
                {data.available
                  ? "Post something you’ve picked up and help it find its way home."
                  : "Found listings will appear here once the database is configured."}
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="py-[86px] max-[720px]:py-[58px] bg-soft">
        <div className="mx-auto w-[min(1160px,calc(100%_-_48px))] max-[720px]:w-[min(calc(100%_-_34px),_560px)]">
          <div className="mb-[29px] flex items-end justify-between gap-5 max-[720px]:flex-col max-[720px]:items-start ">
            <div>
              <span className="inline-flex items-center gap-[9px] text-[11px] font-[750] uppercase tracking-[0.14em] text-accent">
                Easy as a neighborly hello
              </span>
              <h2 className="mt-[11px] text-[clamp(29px,3.3vw,39px)] leading-[1.1] font-[650] tracking-[-0.05em]">
                A small act can mean a lot.
              </h2>
              <p className="mt-[10px] mb-[1em] max-w-[480px] text-[13px] leading-[1.65] text-muted">
                LostLink makes it simple to get the right eyes on the right
                item.
              </p>
            </div>
            <Link
              href="/how-it-works"
              className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-[9px] rounded-[9px] border border-line px-[17px] text-[13px] font-[650] transition-[transform,background,border-color] duration-[180ms] hover:-translate-y-px bg-surface text-ink"
            >
              How it works <ArrowRight size={14} />
            </Link>
          </div>
          <div className="mt-9 grid grid-cols-4 gap-5 max-[720px]:grid-cols-2 max-[720px]:gap-x-4 max-[720px]:gap-y-6">
            {[
              {
                n: "01",
                icon: FileText,
                title: "Tell us what happened",
                desc: "Share a few details about what you lost or found, where it happened, and when.",
              },
              {
                n: "02",
                icon: Search,
                title: "Find a possible match",
                desc: "Search nearby reports and browse thoughtful suggestions from the community.",
              },
              {
                n: "03",
                icon: ShieldCheck,
                title: "Reach out privately",
                desc: "Send a note through LostLink. Your personal contact details stay private.",
              },
              {
                n: "04",
                icon: Sparkles,
                title: "Make the reunion",
                desc: "Coordinate a safe handoff and mark the listing resolved when it’s home.",
              },
            ].map((step) => (
              <article
                className="border-t border-line pr-[18px] pt-[21px] [&_h3]:mb-2 [&_h3]:text-base [&_h3]:font-bold [&_h3]:tracking-[-0.02em] [&_p]:m-0 [&_p]:text-xs [&_p]:leading-[1.7] [&_p]:text-muted"
                key={step.n}
              >
                <span className="text-[11px] font-[750] tracking-[0.12em] text-accent">
                  {step.n} / 04
                </span>
                <div className="my-[19px] grid size-[43px] place-items-center rounded-[13px] bg-mint text-accent">
                  <step.icon size={20} />
                </div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-[86px] max-[720px]:py-[58px]">
        <div className="mx-auto w-[min(1160px,calc(100%_-_48px))] max-[720px]:w-[min(calc(100%_-_34px),_560px)]">
          <div className="mb-[29px] flex items-end justify-between gap-5 max-[720px]:flex-col max-[720px]:items-start ">
            <div>
              <span className="inline-flex items-center gap-[9px] text-[11px] font-[750] uppercase tracking-[0.14em] text-accent">
                Everyday things, found again
              </span>
              <h2 className="mt-[11px] text-[clamp(29px,3.3vw,39px)] leading-[1.1] font-[650] tracking-[-0.05em]">
                Start with a category
              </h2>
              <p className="mt-[10px] mb-[1em] max-w-[480px] text-[13px] leading-[1.65] text-muted">
                A quick path to what you’re looking for. Someone nearby may have
                already spotted it.
              </p>
            </div>
          </div>
          <div className="mt-[27px] grid grid-cols-5 gap-[11px] max-[950px]:grid-cols-3 max-[720px]:grid-cols-2">
            {CATEGORIES.map((category, index) => {
              const Icon = iconMap[index] ?? CircleHelp;
              return (
                <Link
                  key={category}
                  className="flex items-center gap-[11px] rounded-xl border border-line bg-surface p-[15px] text-xs font-semibold transition-[border-color,transform] duration-150 hover:-translate-y-0.5 hover:border-[#91b8a2]"
                  href={`/items?category=${encodeURIComponent(category)}`}
                >
                  <span className="grid size-8 place-items-center rounded-[10px] bg-soft text-accent">
                    <Icon size={16} />
                  </span>
                  {category}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="pt-2 pb-[86px] max-[720px]:pb-[58px]">
        <div className="mx-auto w-[min(1160px,calc(100%_-_48px))] max-[720px]:w-[min(calc(100%_-_34px),_560px)]">
          <div className="relative flex items-center justify-between gap-7 overflow-hidden rounded-[22px] bg-[#244f45] px-12 py-11 text-white after:absolute after:top-[-150px] after:right-[17%] after:size-[300px] after:rounded-full after:border after:border-[#ffffff19] after:shadow-[0_0_0_35px_#ffffff09,0_0_0_72px_#ffffff07] max-[720px]:flex-col max-[720px]:items-start max-[720px]:px-6 max-[720px]:py-[30px] [&_h2]:relative [&_h2]:z-[1] [&_h2]:mb-[9px] [&_h2]:text-[31px] [&_h2]:font-bold [&_h2]:tracking-[-0.05em] [&_p]:relative [&_p]:z-[1] [&_p]:m-0 [&_p]:text-[13px] [&_p]:text-[#d0e2da] max-[720px]:[&_h2]:text-[26px]">
            <div>
              <h2>Let’s get good things back.</h2>
              <p>
                Join neighbors who show up, keep an eye out, and bring things
                home.
              </p>
            </div>
            <Link
              href="/register"
              className="relative z-[1] inline-flex min-h-11 cursor-pointer items-center justify-center gap-[9px] whitespace-nowrap rounded-[9px] border border-[#e5efaa] bg-[#e5efaa] px-[17px] text-[13px] font-[650] text-[#21443b] transition-[transform,background,border-color] duration-[180ms] hover:-translate-y-px"
            >
              Join the community <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
