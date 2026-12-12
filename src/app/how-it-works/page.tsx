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
    <div className="container">
      <div className="content-prose">
        <span className="eyebrow">A simple path to a happy ending</span>
        <h1>Good neighbors make all the difference.</h1>
        <p>
          LostLink helps everyday people reconnect the things that make everyday
          life work. Here’s how to get started, whether you’re looking for
          something or helping someone else find it.
        </p>
        <div
          className="content-cards"
          style={{ gridTemplateColumns: "1fr 1fr" }}
        >
          {steps.map((step) => (
            <article className="info-card" key={step.no}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span className="step-number">{step.no} / 04</span>
                <span className="step-icon" style={{ margin: 0 }}>
                  <step.icon size={19} />
                </span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
        <section className="dashboard-panel">
          <h2 style={{ fontSize: 16, marginTop: 0 }}>
            A few thoughtful reminders
          </h2>
          <p style={{ fontSize: 12, color: "var(--muted)", lineHeight: 1.8 }}>
            <ShieldCheck
              size={15}
              style={{
                display: "inline",
                verticalAlign: "-3px",
                marginRight: 6,
                color: "var(--accent)",
              }}
            />
            Keep personal details like your home address and phone number out of
            public descriptions. Use private inquiries to coordinate, and choose
            a public place for handoffs when you can.
          </p>
          <p className="form-note">
            <Check
              size={14}
              style={{
                display: "inline",
                verticalAlign: "-3px",
                marginRight: 6,
                color: "var(--accent)",
              }}
            />
            If it’s yours, a small detail only you would know can help the
            finder confirm.
          </p>
        </section>
        <div className="cta-panel" style={{ marginTop: 28 }}>
          <div>
            <h2>Ready to bring something home?</h2>
            <p>Start by browsing active listings in your community.</p>
          </div>
          <Link href="/items" className="button">
            Browse items <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
}
