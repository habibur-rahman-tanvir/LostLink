"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { itemSchema } from "@/lib/validations";
import { CATEGORIES } from "@/lib/constants";
import { createItem, updateItem } from "@/actions/item.actions";
import {
  ImageUploader,
  type UploadedImage,
} from "@/components/forms/image-uploader";
import type { z } from "zod";

type Values = z.input<typeof itemSchema>;

type ItemFormProps = {
  initial?: Partial<Values>;
  itemId?: string;
};

const today = new Date().toISOString().slice(0, 10);

export function ItemForm({ initial, itemId }: ItemFormProps) {
  const router = useRouter();

  const [images, setImages] = useState<UploadedImage[]>(initial?.images ?? []);
  const [busy, setBusy] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Values>({
    resolver: zodResolver(itemSchema),
    defaultValues: {
      title: initial?.title ?? "",
      description: initial?.description ?? "",
      type: initial?.type ?? "lost",
      category: initial?.category ?? "Other",
      location: {
        city: initial?.location?.city ?? "",
        area: initial?.location?.area ?? "",
        details: initial?.location?.details ?? "",
      },
      dateOccurred: initial?.dateOccurred ?? today,
      images: initial?.images ?? [],
    },
  });

  async function submit(values: Values) {
    setBusy(true);
    const result = itemId
      ? await updateItem(itemId, { ...values, images })
      : await createItem({ ...values, images });
    setBusy(false);
    if (result.error) {
      toast.error(result.error);
      return;
    }
    toast.success(
      itemId ? "Your listing has been updated." : "Your listing is live.",
    );
    router.push(
      itemId ? `/items/${itemId}` : `/items/${"id" in result ? result.id : ""}`,
    );
    router.refresh();
  }

  return (
    <form
      onSubmit={handleSubmit(submit)}
      className="mt-0 max-w-205 rounded-[13px] border border-line bg-surface p-4.75 [&_h2]:m-0 [&_h2]:text-[15px] [&_h2]:font-bold max-[720px]:p-3.75"
    >
      <div className="grid grid-cols-2 gap-4 max-[720px]:grid-cols-1">
        <div className="mb-3.75 grid gap-1.75 [&_label]:text-[11px] [&_label]:font-[650] [&_input]:min-h-10.5 [&_input]:w-full [&_input]:rounded-lg [&_input]:border [&_input]:border-line [&_input]:bg-bg [&_input]:px-3 [&_input]:py-2.5 [&_input]:text-xs [&_input]:text-ink [&_input]:outline-none [&_input:focus]:border-[#73a995] [&_input:focus]:shadow-[0_0_0_3px_#73a99520] [&_select]:min-h-10.5 [&_select]:w-full [&_select]:rounded-lg [&_select]:border [&_select]:border-line [&_select]:bg-bg [&_select]:px-3 [&_select]:py-2.5 [&_select]:text-xs [&_select]:text-ink [&_select]:outline-none [&_select:focus]:border-[#73a995] [&_select:focus]:shadow-[0_0_0_3px_#73a99520] [&_textarea]:min-h-28 [&_textarea]:w-full [&_textarea]:resize-y [&_textarea]:rounded-lg [&_textarea]:border [&_textarea]:border-line [&_textarea]:bg-bg [&_textarea]:px-3 [&_textarea]:py-2.5 [&_textarea]:text-xs [&_textarea]:text-ink [&_textarea]:outline-none [&_textarea:focus]:border-[#73a995] [&_textarea:focus]:shadow-[0_0_0_3px_#73a99520]">
          <label htmlFor="type">Listing type</label>
          <select id="type" {...register("type")}>
            <option value="lost">I lost something</option>
            <option value="found">I found something</option>
          </select>
          {errors.type && (
            <small className="text-[11px] text-[#bd573d]">
              {errors.type.message}
            </small>
          )}
        </div>
        <div className="mb-3.75 grid gap-1.75 [&_label]:text-[11px] [&_label]:font-[650] [&_input]:min-h-10.5 [&_input]:w-full [&_input]:rounded-lg [&_input]:border [&_input]:border-line [&_input]:bg-bg [&_input]:px-3 [&_input]:py-2.5 [&_input]:text-xs [&_input]:text-ink [&_input]:outline-none [&_input:focus]:border-[#73a995] [&_input:focus]:shadow-[0_0_0_3px_#73a99520] [&_select]:min-h-10.5 [&_select]:w-full [&_select]:rounded-lg [&_select]:border [&_select]:border-line [&_select]:bg-bg [&_select]:px-3 [&_select]:py-2.5 [&_select]:text-xs [&_select]:text-ink [&_select]:outline-none [&_select:focus]:border-[#73a995] [&_select:focus]:shadow-[0_0_0_3px_#73a99520] [&_textarea]:min-h-28 [&_textarea]:w-full [&_textarea]:resize-y [&_textarea]:rounded-lg [&_textarea]:border [&_textarea]:border-line [&_textarea]:bg-bg [&_textarea]:px-3 [&_textarea]:py-2.5 [&_textarea]:text-xs [&_textarea]:text-ink [&_textarea]:outline-none [&_textarea:focus]:border-[#73a995] [&_textarea:focus]:shadow-[0_0_0_3px_#73a99520]">
          <label htmlFor="category">Category</label>
          <select id="category" {...register("category")}>
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          {errors.category && (
            <small className="text-[11px] text-[#bd573d]">
              {errors.category.message}
            </small>
          )}
        </div>
      </div>

      <div className="mb-3.75 grid gap-1.75 [&_label]:text-[11px] [&_label]:font-[650] [&_input]:min-h-10.5 [&_input]:w-full [&_input]:rounded-lg [&_input]:border [&_input]:border-line [&_input]:bg-bg [&_input]:px-3 [&_input]:py-2.5 [&_input]:text-xs [&_input]:text-ink [&_input]:outline-none [&_input:focus]:border-[#73a995] [&_input:focus]:shadow-[0_0_0_3px_#73a99520] [&_select]:min-h-10.5 [&_select]:w-full [&_select]:rounded-lg [&_select]:border [&_select]:border-line [&_select]:bg-bg [&_select]:px-3 [&_select]:py-2.5 [&_select]:text-xs [&_select]:text-ink [&_select]:outline-none [&_select:focus]:border-[#73a995] [&_select:focus]:shadow-[0_0_0_3px_#73a99520] [&_textarea]:min-h-28 [&_textarea]:w-full [&_textarea]:resize-y [&_textarea]:rounded-lg [&_textarea]:border [&_textarea]:border-line [&_textarea]:bg-bg [&_textarea]:px-3 [&_textarea]:py-2.5 [&_textarea]:text-xs [&_textarea]:text-ink [&_textarea]:outline-none [&_textarea:focus]:border-[#73a995] [&_textarea:focus]:shadow-[0_0_0_3px_#73a99520]">
        <label htmlFor="title">What is it?</label>
        <input
          id="title"
          placeholder="e.g. Blue canvas tote bag"
          {...register("title")}
        />
        {errors.title && (
          <small className="text-[11px] text-[#bd573d]">
            {errors.title.message}
          </small>
        )}
      </div>

      <div className="mb-3.75 grid gap-1.75 [&_label]:text-[11px] [&_label]:font-[650] [&_input]:min-h-10.5 [&_input]:w-full [&_input]:rounded-lg [&_input]:border [&_input]:border-line [&_input]:bg-bg [&_input]:px-3 [&_input]:py-2.5 [&_input]:text-xs [&_input]:text-ink [&_input]:outline-none [&_input:focus]:border-[#73a995] [&_input:focus]:shadow-[0_0_0_3px_#73a99520] [&_select]:min-h-10.5 [&_select]:w-full [&_select]:rounded-lg [&_select]:border [&_select]:border-line [&_select]:bg-bg [&_select]:px-3 [&_select]:py-2.5 [&_select]:text-xs [&_select]:text-ink [&_select]:outline-none [&_select:focus]:border-[#73a995] [&_select:focus]:shadow-[0_0_0_3px_#73a99520] [&_textarea]:min-h-28 [&_textarea]:w-full [&_textarea]:resize-y [&_textarea]:rounded-lg [&_textarea]:border [&_textarea]:border-line [&_textarea]:bg-bg [&_textarea]:px-3 [&_textarea]:py-2.5 [&_textarea]:text-xs [&_textarea]:text-ink [&_textarea]:outline-none [&_textarea:focus]:border-[#73a995] [&_textarea:focus]:shadow-[0_0_0_3px_#73a99520]">
        <label htmlFor="description">A few details</label>
        <textarea
          id="description"
          placeholder="Color, brand, identifying details, or anything that could help it find its way home..."
          {...register("description")}
        />
        {errors.description && (
          <small className="text-[11px] text-[#bd573d]">
            {errors.description.message}
          </small>
        )}
      </div>

      <div className="mb-3.75 grid gap-1.75 [&_label]:text-[11px] [&_label]:font-[650] [&_input]:min-h-10.5 [&_input]:w-full [&_input]:rounded-lg [&_input]:border [&_input]:border-line [&_input]:bg-bg [&_input]:px-3 [&_input]:py-2.5 [&_input]:text-xs [&_input]:text-ink [&_input]:outline-none [&_input:focus]:border-[#73a995] [&_input:focus]:shadow-[0_0_0_3px_#73a99520] [&_select]:min-h-10.5 [&_select]:w-full [&_select]:rounded-lg [&_select]:border [&_select]:border-line [&_select]:bg-bg [&_select]:px-3 [&_select]:py-2.5 [&_select]:text-xs [&_select]:text-ink [&_select]:outline-none [&_select:focus]:border-[#73a995] [&_select:focus]:shadow-[0_0_0_3px_#73a99520] [&_textarea]:min-h-28 [&_textarea]:w-full [&_textarea]:resize-y [&_textarea]:rounded-lg [&_textarea]:border [&_textarea]:border-line [&_textarea]:bg-bg [&_textarea]:px-3 [&_textarea]:py-2.5 [&_textarea]:text-xs [&_textarea]:text-ink [&_textarea]:outline-none [&_textarea:focus]:border-[#73a995] [&_textarea:focus]:shadow-[0_0_0_3px_#73a99520]">
        <label>
          Photos{" "}
          <span className="text-[11px] leading-[1.6] text-muted">
            (optional)
          </span>
        </label>
        <ImageUploader value={images} onChange={setImages} />
      </div>

      <div className="grid grid-cols-2 gap-4 max-[720px]:grid-cols-1">
        <div className="mb-3.75 grid gap-1.75 [&_label]:text-[11px] [&_label]:font-[650] [&_input]:min-h-10.5 [&_input]:w-full [&_input]:rounded-lg [&_input]:border [&_input]:border-line [&_input]:bg-bg [&_input]:px-3 [&_input]:py-2.5 [&_input]:text-xs [&_input]:text-ink [&_input]:outline-none [&_input:focus]:border-[#73a995] [&_input:focus]:shadow-[0_0_0_3px_#73a99520] [&_select]:min-h-10.5 [&_select]:w-full [&_select]:rounded-lg [&_select]:border [&_select]:border-line [&_select]:bg-bg [&_select]:px-3 [&_select]:py-2.5 [&_select]:text-xs [&_select]:text-ink [&_select]:outline-none [&_select:focus]:border-[#73a995] [&_select:focus]:shadow-[0_0_0_3px_#73a99520] [&_textarea]:min-h-28 [&_textarea]:w-full [&_textarea]:resize-y [&_textarea]:rounded-lg [&_textarea]:border [&_textarea]:border-line [&_textarea]:bg-bg [&_textarea]:px-3 [&_textarea]:py-2.5 [&_textarea]:text-xs [&_textarea]:text-ink [&_textarea]:outline-none [&_textarea:focus]:border-[#73a995] [&_textarea:focus]:shadow-[0_0_0_3px_#73a99520]">
          <label htmlFor="city">City</label>
          <input
            id="city"
            placeholder="e.g. Dhaka"
            {...register("location.city")}
          />
          {errors.location?.city && (
            <small className="text-[11px] text-[#bd573d]">
              {errors.location.city.message}
            </small>
          )}
        </div>
        <div className="mb-3.75 grid gap-1.75 [&_label]:text-[11px] [&_label]:font-[650] [&_input]:min-h-10.5 [&_input]:w-full [&_input]:rounded-lg [&_input]:border [&_input]:border-line [&_input]:bg-bg [&_input]:px-3 [&_input]:py-2.5 [&_input]:text-xs [&_input]:text-ink [&_input]:outline-none [&_input:focus]:border-[#73a995] [&_input:focus]:shadow-[0_0_0_3px_#73a99520] [&_select]:min-h-10.5 [&_select]:w-full [&_select]:rounded-lg [&_select]:border [&_select]:border-line [&_select]:bg-bg [&_select]:px-3 [&_select]:py-2.5 [&_select]:text-xs [&_select]:text-ink [&_select]:outline-none [&_select:focus]:border-[#73a995] [&_select:focus]:shadow-[0_0_0_3px_#73a99520] [&_textarea]:min-h-28 [&_textarea]:w-full [&_textarea]:resize-y [&_textarea]:rounded-lg [&_textarea]:border [&_textarea]:border-line [&_textarea]:bg-bg [&_textarea]:px-3 [&_textarea]:py-2.5 [&_textarea]:text-xs [&_textarea]:text-ink [&_textarea]:outline-none [&_textarea:focus]:border-[#73a995] [&_textarea:focus]:shadow-[0_0_0_3px_#73a99520]">
          <label htmlFor="area">Area or neighborhood</label>
          <input
            id="area"
            placeholder="e.g. Dhanmondi"
            {...register("location.area")}
          />
          {errors.location?.area && (
            <small className="text-[11px] text-[#bd573d]">
              {errors.location.area.message}
            </small>
          )}
        </div>
      </div>

      <div className="mb-3.75 grid gap-1.75 [&_label]:text-[11px] [&_label]:font-[650] [&_input]:min-h-10.5 [&_input]:w-full [&_input]:rounded-lg [&_input]:border [&_input]:border-line [&_input]:bg-bg [&_input]:px-3 [&_input]:py-2.5 [&_input]:text-xs [&_input]:text-ink [&_input]:outline-none [&_input:focus]:border-[#73a995] [&_input:focus]:shadow-[0_0_0_3px_#73a99520] [&_select]:min-h-10.5 [&_select]:w-full [&_select]:rounded-lg [&_select]:border [&_select]:border-line [&_select]:bg-bg [&_select]:px-3 [&_select]:py-2.5 [&_select]:text-xs [&_select]:text-ink [&_select]:outline-none [&_select:focus]:border-[#73a995] [&_select:focus]:shadow-[0_0_0_3px_#73a99520] [&_textarea]:min-h-28 [&_textarea]:w-full [&_textarea]:resize-y [&_textarea]:rounded-lg [&_textarea]:border [&_textarea]:border-line [&_textarea]:bg-bg [&_textarea]:px-3 [&_textarea]:py-2.5 [&_textarea]:text-xs [&_textarea]:text-ink [&_textarea]:outline-none [&_textarea:focus]:border-[#73a995] [&_textarea:focus]:shadow-[0_0_0_3px_#73a99520]">
        <label htmlFor="details">
          Nearby landmark{" "}
          <span className="text-[11px] leading-[1.6] text-muted">
            (optional)
          </span>
        </label>
        <input
          id="details"
          placeholder="A nearby shop, station, or landmark"
          {...register("location.details")}
        />
      </div>

      <div className="mb-3.75 grid max-w-70 gap-1.75 [&_label]:text-[11px] [&_label]:font-[650] [&_input]:min-h-10.5 [&_input]:w-full [&_input]:rounded-lg [&_input]:border [&_input]:border-line [&_input]:bg-bg [&_input]:px-3 [&_input]:py-2.5 [&_input]:text-xs [&_input]:text-ink [&_input]:outline-none [&_input:focus]:border-[#73a995] [&_input:focus]:shadow-[0_0_0_3px_#73a99520] [&_select]:min-h-10.5 [&_select]:w-full [&_select]:rounded-lg [&_select]:border [&_select]:border-line [&_select]:bg-bg [&_select]:px-3 [&_select]:py-2.5 [&_select]:text-xs [&_select]:text-ink [&_select]:outline-none [&_select:focus]:border-[#73a995] [&_select:focus]:shadow-[0_0_0_3px_#73a99520] [&_textarea]:min-h-28 [&_textarea]:w-full [&_textarea]:resize-y [&_textarea]:rounded-lg [&_textarea]:border [&_textarea]:border-line [&_textarea]:bg-bg [&_textarea]:px-3 [&_textarea]:py-2.5 [&_textarea]:text-xs [&_textarea]:text-ink [&_textarea]:outline-none [&_textarea:focus]:border-[#73a995] [&_textarea:focus]:shadow-[0_0_0_3px_#73a99520]">
        <label htmlFor="dateOccurred">
          Date {initial?.type === "found" ? "found" : "lost"}
        </label>
        <input
          id="dateOccurred"
          type="date"
          max={today}
          {...register("dateOccurred")}
        />
        {errors.dateOccurred && (
          <small className="text-[11px] text-[#bd573d]">
            {errors.dateOccurred.message}
          </small>
        )}
      </div>

      <div className="mt-2 flex gap-2.5">
        <button
          className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2.25 rounded-[9px] border border-line px-4.25 text-[13px] font-[650] transition-[transform,background,border-color] duration-180 hover:-translate-y-px bg-[#286b5d] text-white hover:bg-[#1e544a]"
          disabled={busy}
        >
          {busy
            ? "Saving listing…"
            : itemId
              ? "Save changes"
              : "Publish listing"}
        </button>
        <button
          type="button"
          className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2.25 rounded-[9px] border border-line px-4.25 text-[13px] font-[650] transition-[transform,background,border-color] duration-180 hover:-translate-y-px bg-surface text-ink"
          onClick={() => router.back()}
        >
          Cancel
        </button>
      </div>

      <p className="mt-3.25 mb-[1em] text-[11px] leading-[1.6] text-muted">
        Your email address is never shown publicly.
      </p>
    </form>
  );
}
