"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { GalleryImage } from "@/data/galleries";

interface LightboxGalleryProps {
  images: GalleryImage[];
}

export function LightboxGallery({ images }: LightboxGalleryProps) {
  const [active, setActive] = useState<GalleryImage | null>(null);

  useEffect(() => {
    if (!active) return;
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActive(null);
      }
    };
    window.addEventListener("keydown", onEscape);
    return () => window.removeEventListener("keydown", onEscape);
  }, [active]);

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((image) => (
          <button
            key={image.src}
            type="button"
            className="group overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-soft"
            onClick={() => setActive(image)}
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={640}
              height={420}
              className="h-52 w-full object-cover transition duration-300 group-hover:scale-105"
              loading="lazy"
            />
          </button>
        ))}
      </div>
      {active ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4"
          onClick={() => setActive(null)}
        >
          <div className="relative w-full max-w-3xl rounded-2xl bg-white p-3" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              onClick={() => setActive(null)}
              className="absolute right-3 top-3 rounded-full bg-stone-900 px-3 py-1 text-xs font-semibold text-white"
            >
              Đóng
            </button>
            <Image src={active.src} alt={active.alt} width={1200} height={800} className="h-auto w-full rounded-xl object-contain" />
            <p className="px-2 py-3 text-sm text-stone-600">{active.alt}</p>
          </div>
        </div>
      ) : null}
    </>
  );
}
