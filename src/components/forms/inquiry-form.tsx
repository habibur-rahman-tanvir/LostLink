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
        className="mt-2.25 inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2.25 rounded-[9px] border border-line px-4.25 text-[13px] font-[650] transition-[transform,background,border-color] duration-180 hover:-translate-y-px bg-[#286b5d] text-white hover:bg-[#1e544a]"
      >
        Sign in to send an inquiry
      </Link>
    );

  if (data.user.id === ownerId)
    return (
      <p className="my-[1em] text-[11px] leading-[1.6] text-muted">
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
      <div className="mb-3.75 grid gap-1.75 [&_label]:text-[11px] [&_label]:font-[650] [&_input]:min-h-10.5 [&_input]:w-full [&_input]:rounded-lg [&_input]:border [&_input]:border-line [&_input]:bg-bg [&_input]:px-3 [&_input]:py-2.5 [&_input]:text-xs [&_input]:text-ink [&_input]:outline-none [&_input:focus]:border-[#73a995] [&_input:focus]:shadow-[0_0_0_3px_#73a99520] [&_select]:min-h-10.5 [&_select]:w-full [&_select]:rounded-lg [&_select]:border [&_select]:border-line [&_select]:bg-bg [&_select]:px-3 [&_select]:py-2.5 [&_select]:text-xs [&_select]:text-ink [&_select]:outline-none [&_select:focus]:border-[#73a995] [&_select:focus]:shadow-[0_0_0_3px_#73a99520] [&_textarea]:min-h-28 [&_textarea]:w-full [&_textarea]:resize-y [&_textarea]:rounded-lg [&_textarea]:border [&_textarea]:border-line [&_textarea]:bg-bg [&_textarea]:px-3 [&_textarea]:py-2.5 [&_textarea]:text-xs [&_textarea]:text-ink [&_textarea]:outline-none [&_textarea:focus]:border-[#73a995] [&_textarea:focus]:shadow-[0_0_0_3px_#73a99520]">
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

      <p className="text-[11px] leading-[1.6] text-muted">
        Your email address stays private. The poster can reply through LostLink.
      </p>

      <button
        className="mt-2.25 inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2.25 rounded-[9px] border border-line px-4.25 text-[13px] font-[650] transition-[transform,background,border-color] duration-180 hover:-translate-y-px bg-[#286b5d] text-white hover:bg-[#1e544a]"
        disabled={busy || message.trim().length < 10}
      >
        {busy ? "Sending…" : "Send inquiry"}
      </button>
    </form>
  );
}
