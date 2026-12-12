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
      <div
        style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 10 }}
      >
        {value.map((image, index) => (
          <div
            key={image.publicId}
            style={{
              position: "relative",
              width: 83,
              height: 75,
              borderRadius: 9,
              overflow: "hidden",
              border: "1px solid var(--line)",
            }}
          >
            <Image
              src={image.url}
              alt={`Uploaded image ${index + 1}`}
              fill
              sizes="83px"
              style={{ objectFit: "cover" }}
            />
            <button
              type="button"
              aria-label="Remove image"
              onClick={() => onChange(value.filter((_, i) => i !== index))}
              style={{
                position: "absolute",
                top: 4,
                right: 4,
                width: 24,
                height: 24,
                border: 0,
                borderRadius: 6,
                color: "white",
                background: "#172c2ccc",
                display: "grid",
                placeItems: "center",
                cursor: "pointer",
              }}
            >
              <Trash2 size={13} />
            </button>
          </div>
        ))}
        {value.length < maxImages && (
          <button
            type="button"
            className="button button-secondary"
            onClick={() => inputRef.current?.click()}
            disabled={busy}
            style={{
              width: 83,
              height: 75,
              padding: 0,
              flexDirection: "column",
              gap: 5,
            }}
          >
            {busy ? (
              <LoaderCircle size={19} className="animate-spin" />
            ) : (
              <ImagePlus size={19} />
            )}
            <span style={{ fontSize: 9 }}>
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
        <div
          style={{
            height: 4,
            background: "var(--line)",
            borderRadius: 5,
            overflow: "hidden",
            marginBottom: 7,
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${progress}%`,
              background: "var(--accent)",
              transition: "width .2s",
            }}
          />
        </div>
      )}
      <p className="form-note">
        <UploadCloud
          size={12}
          style={{ display: "inline", verticalAlign: "-2px", marginRight: 4 }}
        />
        Up to {maxImages} images, 5 MB each. JPG, PNG, WebP, AVIF.
      </p>
    </div>
  );
}
