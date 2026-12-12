import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, HandHeart, MapPin, Sparkles } from "lucide-react";
export const metadata: Metadata = { title: "About LostLink" };
export default function AboutPage() {
  return (
    <div className="container">
      <div className="content-prose">
        <span className="eyebrow">About LostLink</span>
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
        <div className="content-cards">
          <article className="info-card">
            <span className="step-icon" style={{ marginTop: 0 }}>
              <HandHeart size={20} />
            </span>
            <h3>People before platform</h3>
            <p>
              LostLink is here to make it easier for neighbors to help
              neighbors, one thoughtful message at a time.
            </p>
          </article>
          <article className="info-card">
            <span className="step-icon" style={{ marginTop: 0 }}>
              <MapPin size={20} />
            </span>
            <h3>Rooted in community</h3>
            <p>
              Location and useful details help a listing reach people who are in
              the right place to make a difference.
            </p>
          </article>
          <article className="info-card">
            <span className="step-icon" style={{ marginTop: 0 }}>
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
        <div className="cta-panel" style={{ marginTop: 28 }}>
          <div>
            <h2>Look out for your neighbors.</h2>
            <p>Join LostLink or browse what’s been shared around you.</p>
          </div>
          <Link href="/register" className="button">
            Join the community <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
}
