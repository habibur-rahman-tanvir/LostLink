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
      <div className="relative grid h-[430px] place-items-center overflow-hidden rounded-[17px] bg-soft text-muted [&_img]:h-full [&_img]:w-full [&_img]:object-cover max-[720px]:h-[300px]">
        {images[current]?.url ? (
          <Image
            src={images[current].url}
            alt={title}
            fill
            sizes="(max-width: 720px) 100vw, 55vw"
            className="object-cover"
          />
        ) : (
          <ImageIcon size={48} strokeWidth={1.2} />
        )}
      </div>
      {images.length > 1 && (
        <div className="mt-[9px] flex gap-2">
          {images.map((image, index) => (
            <button
              key={image.publicId}
              onClick={() => setCurrent(index)}
              aria-label={`Show image ${index + 1}`}
              className={`relative h-[55px] w-[65px] cursor-pointer overflow-hidden rounded-lg p-0 ${
                index === current
                  ? "border-2 border-accent"
                  : "border border-line"
              }`}
            >
              <Image
                src={image.url}
                alt={`${title} ${index + 1}`}
                fill
                sizes="65px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
