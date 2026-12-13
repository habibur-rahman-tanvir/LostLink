"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { ImagePlus, LoaderCircle, Trash2, UploadCloud } from "lucide-react";
import { toast } from "sonner";
import { MAX_IMAGE_BYTES, MAX_IMAGES } from "@/lib/constants";

export type UploadedImage = { url: string; publicId: string };
const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/avif"];

export function ImageUploader({
  value,
  onChange,
  maxImages = MAX_IMAGES,
}: {
  value: UploadedImage[];
  onChange: (images: UploadedImage[]) => void;
  maxImages?: number;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  async function upload(file: File) {
    if (!allowedTypes.includes(file.type)) {
      toast.error("Choose a JPG, PNG, WebP, or AVIF image.");
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      toast.error("Each image must be 5 MB or smaller.");
      return;
    }
    setBusy(true);
    setProgress(0);
    try {
      const signed = await fetch("/api/cloudinary/sign");
      const data = (await signed.json()) as {
        error?: string;
        timestamp: number;
        folder: string;
        signature: string;
        allowedFormats: string;
        apiKey: string;
        cloudName: string;
      };
      if (!signed.ok)
        throw new Error(data.error ?? "Image uploads are unavailable.");
      const form = new FormData();
      form.append("file", file);
      form.append("api_key", data.apiKey);
      form.append("timestamp", String(data.timestamp));
      form.append("folder", data.folder);
      form.append("allowed_formats", data.allowedFormats);
      form.append("signature", data.signature);
      const xhr = new XMLHttpRequest();
      const result = await new Promise<UploadedImage>((resolve, reject) => {
        xhr.open(
          "POST",
          `https://api.cloudinary.com/v1_1/${data.cloudName}/image/upload`,
        );
        xhr.upload.onprogress = (event) => {
          if (event.lengthComputable)
            setProgress(Math.round((event.loaded / event.total) * 100));
        };
        xhr.onerror = () => reject(new Error("Upload connection failed."));
        xhr.onload = () => {
          const response = JSON.parse(xhr.responseText) as {
            secure_url?: string;
            public_id?: string;
            error?: { message: string };
          };
          if (
            xhr.status >= 200 &&
            xhr.status < 300 &&
            response.secure_url &&
            response.public_id
          )
            resolve({ url: response.secure_url, publicId: response.public_id });
          else
            reject(
              new Error(response.error?.message ?? "Image upload failed."),
            );
        };
        xhr.send(form);
      });
      onChange([...value, result]);
      toast.success("Image uploaded.");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Image upload failed.",
      );
    } finally {
      setBusy(false);
      setProgress(0);
      if (inputRef.current) inputRef.current.value = "";
    }
  }
  return (
    <div>
      <div className="mb-[10px] flex flex-wrap gap-[10px]">
        {value.map((image, index) => (
          <div
            key={image.publicId}
            className="relative h-[75px] w-[83px] overflow-hidden rounded-[9px] border border-line"
          >
            <Image
              src={image.url}
              alt={`Uploaded image ${index + 1}`}
              fill
              sizes="83px"
              className="object-cover"
            />
            <button
              type="button"
              aria-label="Remove image"
              onClick={() => onChange(value.filter((_, i) => i !== index))}
              className="absolute top-1 right-1 grid size-6 cursor-pointer place-items-center rounded-md border-0 bg-[#172c2ccc] text-white"
            >
              <Trash2 size={13} />
            </button>
          </div>
        ))}
        {value.length < maxImages && (
          <button
            type="button"
            className="flex h-[75px] w-[83px] cursor-pointer flex-col items-center justify-center gap-[5px] rounded-[9px] border border-line bg-surface p-0 text-ink transition-[transform,background,border-color] duration-[180ms] hover:-translate-y-px"
            onClick={() => inputRef.current?.click()}
            disabled={busy}
          >
            {busy ? (
              <LoaderCircle size={19} className="animate-spin" />
            ) : (
              <ImagePlus size={19} />
            )}
            <span className="text-[9px]">
              {busy ? `${progress}%` : "Add image"}
            </span>
          </button>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept={allowedTypes.join(",")}
        hidden
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) void upload(file);
        }}
      />
      {busy && (
        <div className="mb-[7px] h-1 overflow-hidden rounded-[5px] bg-line">
          <div
            className="h-full bg-accent transition-[width] duration-200"
            style={{
              width: `${progress}%`,
            }}
          />
        </div>
      )}
      <p className="text-[11px] leading-[1.6] text-muted">
        <UploadCloud
          size={12}
          className="mr-1 inline align-[-2px]"
        />
        Up to {maxImages} images, 5 MB each. JPG, PNG, WebP, AVIF.
      </p>
    </div>
  );
}
