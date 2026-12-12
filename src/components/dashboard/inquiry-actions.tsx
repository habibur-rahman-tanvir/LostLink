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
    <div style={{ display: "flex", gap: 7, marginTop: 10 }}>
      {status === "pending" && (
        <button
          className="button button-secondary button-small"
          onClick={() => update("read")}
        >
          <CheckCheck size={13} />
          Mark read
        </button>
      )}
      <button
        className="button button-quiet button-small"
        onClick={() => update("closed")}
      >
        <X size={13} />
        Close
      </button>
    </div>
  );
}
