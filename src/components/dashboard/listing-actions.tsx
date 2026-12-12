"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Eye, Pencil, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { setItemStatus } from "@/actions/item.actions";
import { DeleteListingButton } from "@/components/dashboard/delete-listing-button";
export function ListingActions({
  id,
  status,
}: {
  id: string;
  status: "active" | "resolved";
}) {
  const router = useRouter();
  async function toggle() {
    const result = await setItemStatus(
      id,
      status === "active" ? "resolved" : "active",
    );
    if (result.error) toast.error(result.error);
    else {
      toast.success(
        status === "active"
          ? "Marked as resolved."
          : "Listing is active again.",
      );
      router.refresh();
    }
  }
  return (
    <div className="table-actions">
      <Link
        className="icon-button"
        aria-label="View listing"
        href={`/items/${id}`}
      >
        <Eye size={14} />
      </Link>
      <Link
        className="icon-button"
        aria-label="Edit listing"
        href={`/dashboard/listings/${id}/edit`}
      >
        <Pencil size={14} />
      </Link>
      <button
        className="icon-button"
        aria-label={
          status === "active" ? "Mark resolved" : "Reactivate listing"
        }
        onClick={toggle}
      >
        {status === "active" ? <Check size={14} /> : <RotateCcw size={14} />}
      </button>
      <DeleteListingButton id={id} />
    </div>
  );
}
