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
const today = new Date().toISOString().slice(0, 10);
export function ItemForm({
  initial,
  itemId,
}: {
  initial?: Partial<Values>;
  itemId?: string;
}) {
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
      className="dashboard-panel"
      style={{ maxWidth: 820, marginTop: 0 }}
    >
      <div className="profile-grid">
        <div className="field">
          <label htmlFor="type">Listing type</label>
          <select id="type" {...register("type")}>
            <option value="lost">I lost something</option>
            <option value="found">I found something</option>
          </select>
          {errors.type && (
            <small className="error-text">{errors.type.message}</small>
          )}
        </div>
        <div className="field">
          <label htmlFor="category">Category</label>
          <select id="category" {...register("category")}>
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          {errors.category && (
            <small className="error-text">{errors.category.message}</small>
          )}
        </div>
      </div>
      <div className="field">
        <label htmlFor="title">What is it?</label>
        <input
          id="title"
          placeholder="e.g. Blue canvas tote bag"
          {...register("title")}
        />
        {errors.title && (
          <small className="error-text">{errors.title.message}</small>
        )}
      </div>
      <div className="field">
        <label htmlFor="description">A few details</label>
        <textarea
          id="description"
          placeholder="Color, brand, identifying details, or anything that could help it find its way home..."
          {...register("description")}
        />
        {errors.description && (
          <small className="error-text">{errors.description.message}</small>
        )}
      </div>
      <div className="field">
        <label>
          Photos <span className="form-note">(optional)</span>
        </label>
        <ImageUploader value={images} onChange={setImages} />
      </div>
      <div className="profile-grid">
        <div className="field">
          <label htmlFor="city">City</label>
          <input
            id="city"
            placeholder="e.g. Dhaka"
            {...register("location.city")}
          />
          {errors.location?.city && (
            <small className="error-text">{errors.location.city.message}</small>
          )}
        </div>
        <div className="field">
          <label htmlFor="area">Area or neighborhood</label>
          <input
            id="area"
            placeholder="e.g. Dhanmondi"
            {...register("location.area")}
          />
          {errors.location?.area && (
            <small className="error-text">{errors.location.area.message}</small>
          )}
        </div>
      </div>
      <div className="field">
        <label htmlFor="details">
          Nearby landmark <span className="form-note">(optional)</span>
        </label>
        <input
          id="details"
          placeholder="A nearby shop, station, or landmark"
          {...register("location.details")}
        />
      </div>
      <div className="field" style={{ maxWidth: 280 }}>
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
          <small className="error-text">{errors.dateOccurred.message}</small>
        )}
      </div>
      <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
        <button className="button button-primary" disabled={busy}>
          {busy
            ? "Saving listing…"
            : itemId
              ? "Save changes"
              : "Publish listing"}
        </button>
        <button
          type="button"
          className="button button-secondary"
          onClick={() => router.back()}
        >
          Cancel
        </button>
      </div>
      <p className="form-note" style={{ marginTop: 13 }}>
        Your email address is never shown publicly.
      </p>
    </form>
  );
}
