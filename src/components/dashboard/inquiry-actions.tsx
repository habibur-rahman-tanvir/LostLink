"use client";
import { useRouter } from "next/navigation";
import { CheckCheck, X } from "lucide-react";
import { toast } from "sonner";
import { updateInquiryStatus } from "@/actions/inquiry.actions";
export function InquiryActions({
  id,
  status,
}: {
  id: string;
  status: "pending" | "read" | "closed";
}) {
  const router = useRouter();
  async function update(next: "read" | "closed") {
    const result = await updateInquiryStatus(id, next);
    if (result.error) toast.error(result.error);
    else {
      toast.success(next === "read" ? "Marked as read." : "Inquiry closed.");
      router.refresh();
    }
  }
  if (status === "closed") return null;
  return (
    <div className="mt-[10px] flex gap-[7px]">
      {status === "pending" && (
        <button
          className="inline-flex cursor-pointer items-center justify-center gap-[9px] rounded-[9px] border border-line px-3 text-xs font-[650] transition-[transform,background,border-color] duration-[180ms] hover:-translate-y-px bg-surface text-ink min-h-9 px-3 text-xs"
          onClick={() => update("read")}
        >
          <CheckCheck size={13} />
          Mark read
        </button>
      )}
      <button
        className="inline-flex cursor-pointer items-center justify-center gap-[9px] rounded-[9px] border border-line px-3 text-xs font-[650] transition-[transform,background,border-color] duration-[180ms] hover:-translate-y-px border-transparent bg-transparent text-muted min-h-9 px-3 text-xs"
        onClick={() => update("closed")}
      >
        <X size={13} />
        Close
      </button>
    </div>
  );
}
