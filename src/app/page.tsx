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
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">
              <i className="eyebrow-dot" /> A better way to find your way back
            </span>
            <h1>
              Lost something?
              <br />
              <em>Let’s bring it home.</em>
            </h1>
            <p className="hero-copy">
              Good things have a way of finding their way back. Tell your
              community what’s missing, or help a neighbor reconnect with what
              matters.
            </p>
            <div className="hero-buttons">
              <Link
                className="button button-primary"
                href="/dashboard/listings/create"
              >
                Report an item <ArrowRight size={15} />
              </Link>
              <Link className="button button-secondary" href="/items">
                Browse found items <ArrowUpRight size={14} />
              </Link>
            </div>
            <form className="hero-search" action="/items">
              <Search size={17} color="var(--muted)" />
              <input
                name="q"
                placeholder="Search wallets, keys, places..."
                aria-label="Search listings"
              />
              <button
                className="button button-primary button-small"
                type="submit"
              >
                Search
              </button>
            </form>
            <div className="trust-row" style={{ marginTop: 24 }}>
              <div className="trust-avatars">
                <span>J</span>
                <span>A</span>
                <span>M</span>
                <span>S</span>
              </div>
              <span>A thoughtful community, looking out for each other.</span>
            </div>
          </div>
          <div
            className="hero-art"
            aria-label="Illustration of a map with two location pins"
          >
            <div className="art-grid" />
            <div className="art-orbit" />
            <div className="map-path" />
            <div className="map-pin pin-one">
              <MapPin size={22} />
            </div>
            <div className="map-pin pin-two">
              <MapPin size={22} />
            </div>
            <div className="floating-card">
              <div className="floating-card-icon">
                <Check size={17} />
              </div>
              <div>
                <strong>It found its way back</strong>
                <small>One more happy reunion</small>
              </div>
            </div>
            <div className="art-note">
              <strong>A little closer already</strong>
              <span>Community connections in motion</span>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-band">
        <div className="container stats-grid">
          <div className="stat">
            <strong>
              {data.available ? data.total.toLocaleString() : "—"}
            </strong>
            <span>Items shared</span>
          </div>
          <div className="stat">
            <strong>
              {data.available ? data.resolved.toLocaleString() : "—"}
            </strong>
            <span>Happy reunions</span>
          </div>
          <div className="stat">
            <strong>
              {data.available ? data.active.toLocaleString() : "—"}
            </strong>
            <span>Still looking</span>
          </div>
          <div className="stat">
            <strong>
              {data.available ? data.members.toLocaleString() : "—"}
            </strong>
            <span>Good neighbors</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">A community that cares</span>
              <h2 className="section-title">Still looking</h2>
              <p className="section-desc">
                The latest things neighbors hope to find again.
              </p>
            </div>
            <Link href="/items?type=lost" className="button button-secondary">
              Browse lost items <ArrowRight size={14} />
            </Link>
          </div>
          {data.lost.length ? (
            <div className="item-grid">
              {data.lost.map((item) => (
                <ItemCard key={item._id} item={item} />
              ))}
            </div>
          ) : (
            <div className="empty-state" style={{ padding: 30 }}>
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

      <section className="section section-soft">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Spotted and picked up</span>
              <h2 className="section-title">Found by neighbors</h2>
              <p className="section-desc">
                A few things their owners may already be looking for.
              </p>
            </div>
            <Link href="/items?type=found" className="button button-secondary">
              Browse found items <ArrowRight size={14} />
            </Link>
          </div>
          {data.found.length ? (
            <div className="item-grid">
              {data.found.map((item) => (
                <ItemCard key={item._id} item={item} />
              ))}
            </div>
          ) : (
            <div className="empty-state" style={{ padding: 30 }}>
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

      <section className="section section-soft">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Easy as a neighborly hello</span>
              <h2 className="section-title">A small act can mean a lot.</h2>
              <p className="section-desc">
                LostLink makes it simple to get the right eyes on the right
                item.
              </p>
            </div>
            <Link href="/how-it-works" className="button button-secondary">
              How it works <ArrowRight size={14} />
            </Link>
          </div>
          <div className="steps-grid">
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
              <article className="step-card" key={step.n}>
                <span className="step-number">{step.n} / 04</span>
                <div className="step-icon">
                  <step.icon size={20} />
                </div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Everyday things, found again</span>
              <h2 className="section-title">Start with a category</h2>
              <p className="section-desc">
                A quick path to what you’re looking for. Someone nearby may have
                already spotted it.
              </p>
            </div>
          </div>
          <div className="category-grid">
            {CATEGORIES.map((category, index) => {
              const Icon = iconMap[index] ?? CircleHelp;
              return (
                <Link
                  key={category}
                  className="category-tile"
                  href={`/items?category=${encodeURIComponent(category)}`}
                >
                  <span className="category-icon">
                    <Icon size={16} />
                  </span>
                  {category}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 8 }}>
        <div className="container">
          <div className="cta-panel">
            <div>
              <h2>Let’s get good things back.</h2>
              <p>
                Join neighbors who show up, keep an eye out, and bring things
                home.
              </p>
            </div>
            <Link href="/register" className="button">
              Join the community <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
