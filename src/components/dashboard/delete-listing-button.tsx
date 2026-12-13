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
        <button className="inline-grid size-[39px] cursor-pointer place-items-center rounded-full border border-line bg-transparent text-ink" aria-label="Delete listing">
          <Trash2 size={14} />
        </button>
      </AlertDialogTrigger>
      <AlertDialogPortal>
        <AlertDialogOverlay className="fixed inset-0 z-[80] animate-[fade-in_0.14s_ease-out] bg-[#0b1513a8] backdrop-blur-[3px]" />
        <AlertDialogContent className="fixed top-1/2 left-1/2 z-[81] w-[min(420px,calc(100vw_-_32px))] -translate-x-1/2 -translate-y-1/2 animate-[dialog-in_0.16s_ease-out] rounded-2xl border border-line bg-surface p-[23px] shadow-[0_25px_80px_#0003]">
          <span
            className="mb-[19px] mt-0 grid size-[43px] place-items-center rounded-[13px] bg-[#f7e7da] text-[#985833]"
          >
            <Trash2 size={18} />
          </span>
          <AlertDialogTitle className="mt-[17px] block text-[19px] font-bold tracking-[-0.035em]">
            Delete this listing?
          </AlertDialogTitle>
          <AlertDialogDescription className="mt-2 block text-xs leading-[1.7] text-muted">
            This permanently removes the listing and its inquiry history. Any
            uploaded listing photos will also be deleted.
          </AlertDialogDescription>
          <div className="mt-[22px] flex justify-end gap-2">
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
