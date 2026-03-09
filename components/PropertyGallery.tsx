"use client";

import { useState } from "react";
import Image from "next/image";

interface PropertyGalleryProps {
  images: string[];
  title: string;
}

export default function PropertyGallery({ images, title }: PropertyGalleryProps) {
  const [fullscreenIndex, setFullscreenIndex] = useState<number | null>(null);

  if (!images || images.length === 0) return null;

  const mainImage = images[0];

  return (
    <>
      {/* Main Image Banner */}
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl shadow-sm group cursor-pointer" onClick={() => setFullscreenIndex(0)}>
        <Image
          src={mainImage}
          alt={title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          placeholder="blur"
          blurDataURL={mainImage} /* In a real app, generate a tiny base64 placeholder */
          priority
        />
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="bg-mosque text-white text-xs font-medium px-3 py-1.5 rounded-full uppercase tracking-wider shadow-sm">
            Premium
          </span>
          <span className="bg-white/90 backdrop-blur text-nordic text-xs font-medium px-3 py-1.5 rounded-full uppercase tracking-wider shadow-sm">
            New
          </span>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            setFullscreenIndex(0);
          }}
          className="absolute bottom-4 right-4 bg-white/90 hover:bg-white text-nordic px-4 py-2 rounded-lg text-sm font-medium shadow-lg backdrop-blur transition-all flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-sm">grid_view</span>
          View All Photos
        </button>
      </div>

      {/* Thumbnails Row */}
      {images.length > 1 && (
        <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2 snap-x mt-4">
          {images.map((img, i) => (
            <div
              key={i}
              onClick={() => setFullscreenIndex(i)}
              className={`flex-none w-48 aspect-[4/3] rounded-lg overflow-hidden cursor-pointer transition-opacity snap-start ${
                i === 0 ? "ring-2 ring-mosque ring-offset-2 ring-offset-clear-day" : "opacity-70 hover:opacity-100"
              }`}
            >
              <Image src={img} alt={`Thumbnail ${i}`} width={192} height={144} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      )}

      {/* Fullscreen Overlay */}
      {fullscreenIndex !== null && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex flex-col items-center justify-center">
          <button
            onClick={() => setFullscreenIndex(null)}
            className="absolute top-6 right-6 text-white/70 hover:text-white p-2"
          >
            <span className="material-symbols-outlined text-3xl">close</span>
          </button>
          
          <div className="relative w-full max-w-5xl aspect-video mx-auto px-4">
            <Image
              src={images[fullscreenIndex]}
              alt={`${title} - image ${fullscreenIndex + 1}`}
              fill
              className="object-contain"
            />
          </div>
          
          <div className="absolute bottom-6 flex items-center gap-6">
            <button
              onClick={() => setFullscreenIndex((prev) => (prev! > 0 ? prev! - 1 : prev))}
              disabled={fullscreenIndex === 0}
              className="p-3 bg-white/10 hover:bg-white/20 rounded-full text-white disabled:opacity-30 transition-colors"
            >
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <span className="text-white text-sm font-medium">
              {fullscreenIndex + 1} / {images.length}
            </span>
            <button
              onClick={() => setFullscreenIndex((prev) => (prev! < images.length - 1 ? prev! + 1 : prev))}
              disabled={fullscreenIndex === images.length - 1}
              className="p-3 bg-white/10 hover:bg-white/20 rounded-full text-white disabled:opacity-30 transition-colors"
            >
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
