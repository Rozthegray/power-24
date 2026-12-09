"use client";

import { useState } from "react";

interface ProductGalleryPreviewProps {
  primaryImage: string;
  images?: string[];
  alt: string;
  badge?: string;
  badgeClassName?: string;
}

export default function ProductGalleryPreview({
  primaryImage,
  images,
  alt,
  badge,
  badgeClassName = "bg-amber-400 text-[#1D1D1F]",
}: ProductGalleryPreviewProps) {
  const gallery = images && images.length > 0 ? images : [primaryImage];
  const [selected, setSelected] = useState(0);
  const currentSrc = gallery[selected] || primaryImage;

  return (
    <div className="space-y-2 mb-3">
      <div className="relative aspect-[4/3] bg-[#F5F5F7] rounded-2xl overflow-hidden">
        <img
          src={currentSrc}
          alt={alt}
          style={{ mixBlendMode: "multiply" }}
          className="w-full h-full object-contain p-2 transition-all duration-200"
        />
        {badge && (
          <span
            className={`absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${badgeClassName}`}
          >
            {badge}
          </span>
        )}
      </div>

      {gallery.length > 1 && (
        <div
          className="flex items-center gap-1.5"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
        >
          {gallery.map((src, idx) => (
            <button
              key={`${src}-${idx}`}
              type="button"
              onClick={() => setSelected(idx)}
              className={`w-10 h-10 rounded-xl bg-[#F5F5F7] overflow-hidden border transition ${
                selected === idx
                  ? "border-[#1D1D1F] ring-1 ring-[#1D1D1F]"
                  : "border-black/10 opacity-70 hover:opacity-100"
              }`}
            >
              <img
                src={src}
                alt={`${alt} angle ${idx + 1}`}
                style={{ mixBlendMode: "multiply" }}
                className="w-full h-full object-contain p-0.5"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
