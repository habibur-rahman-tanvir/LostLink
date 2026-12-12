"use client";
import Image from "next/image";
import { useState } from "react";
import { Image as ImageIcon } from "lucide-react";
export function ImageGallery({
  images,
  title,
}: {
  images: { url: string; publicId: string }[];
  title: string;
}) {
  const [current, setCurrent] = useState(0);
  return (
    <div>
      <div className="detail-image">
        {images[current]?.url ? (
          <Image
            src={images[current].url}
            alt={title}
            fill
            sizes="(max-width: 720px) 100vw, 55vw"
            style={{ objectFit: "cover" }}
          />
        ) : (
          <ImageIcon size={48} strokeWidth={1.2} />
        )}
      </div>
      {images.length > 1 && (
        <div style={{ display: "flex", gap: 8, marginTop: 9 }}>
          {images.map((image, index) => (
            <button
              key={image.publicId}
              onClick={() => setCurrent(index)}
              aria-label={`Show image ${index + 1}`}
              style={{
                width: 65,
                height: 55,
                borderRadius: 8,
                overflow: "hidden",
                border:
                  index === current
                    ? "2px solid var(--accent)"
                    : "1px solid var(--line)",
                position: "relative",
                padding: 0,
                cursor: "pointer",
              }}
            >
              <Image
                src={image.url}
                alt={`${title} ${index + 1}`}
                fill
                sizes="65px"
                style={{ objectFit: "cover" }}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
