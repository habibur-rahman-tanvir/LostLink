"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import { deleteItem } from "@/actions/item.actions";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogOverlay,
  AlertDialogPortal,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

export function DeleteListingButton({ id }: { id: string }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  async function remove() {
    const result = await deleteItem(id);
    if (result.error) toast.error(result.error);
    else {
      toast.success("Listing deleted.");
      router.refresh();
    }
  }
  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        <button className="icon-button" aria-label="Delete listing">
          <Trash2 size={14} />
        </button>
      </AlertDialogTrigger>
      <AlertDialogPortal>
        <AlertDialogOverlay className="dialog-overlay" />
        <AlertDialogContent className="dialog-content">
          <span
            className="step-icon"
            style={{ marginTop: 0, background: "#f7e7da", color: "#985833" }}
          >
            <Trash2 size={18} />
          </span>
          <AlertDialogTitle className="dialog-title">
            Delete this listing?
          </AlertDialogTitle>
          <AlertDialogDescription className="dialog-description">
            This permanently removes the listing and its inquiry history. Any
            uploaded listing photos will also be deleted.
          </AlertDialogDescription>
          <div className="dialog-actions">
            <AlertDialogCancel asChild>
              <Button variant="secondary">Keep listing</Button>
            </AlertDialogCancel>
            <AlertDialogAction asChild>
              <Button variant="primary" onClick={remove}>
                Delete listing
              </Button>
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialogPortal>
    </AlertDialog>
  );
}
