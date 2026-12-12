"use client";
import { useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { sendInquiry } from "@/actions/inquiry.actions";
export function InquiryForm({
  itemId,
  ownerId,
}: {
  itemId: string;
  ownerId: string;
}) {
  const { data } = useSession();
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  if (!data?.user)
    return (
      <Link
        href={`/login?callbackUrl=${encodeURIComponent(`/items/${itemId}`)}`}
        className="button button-primary"
      >
        Sign in to send an inquiry
      </Link>
    );
  if (data.user.id === ownerId)
    return (
      <p className="form-note">
        This is your listing. You can manage it from your dashboard.
      </p>
    );
  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    const result = await sendInquiry({ itemId, message });
    setBusy(false);
    if (result.error) {
      toast.error(result.error);
      return;
    }
    setMessage("");
    toast.success("Your message was sent privately.");
    router.refresh();
  }
  return (
    <form onSubmit={submit}>
      <div className="field">
        <label htmlFor="message">Send a private message</label>
        <textarea
          id="message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          required
          minLength={10}
          maxLength={1500}
          placeholder="Share why you think this could be a match, or ask a helpful question…"
        />
      </div>
      <p className="form-note">
        Your email address stays private. The poster can reply through LostLink.
      </p>
      <button
        className="button button-primary"
        disabled={busy || message.trim().length < 10}
        style={{ width: "100%" }}
      >
        {busy ? "Sending…" : "Send inquiry"}
      </button>
    </form>
  );
}
