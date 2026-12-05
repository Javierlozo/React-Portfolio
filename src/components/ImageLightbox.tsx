"use client";
import React, { useEffect } from "react";
import Image from "next/image";

interface ImageLightboxProps {
  src: string;
  alt?: string;
  caption?: string;
  isOpen: boolean;
  onClose: () => void;
}

export default function ImageLightbox({ src, alt, caption, isOpen, onClose }: ImageLightboxProps) {

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleEscape);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-modal flex items-center justify-center p-4 sm:p-6 bg-black/90"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Image zoom"
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 p-2 min-w-[44px] min-h-[44px] flex items-center justify-center text-white/80 hover:text-white transition-colors"
        aria-label="Close"
      >
        <svg viewBox="0 0 16 16" width="18" height="18" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <path d="m3.5 3.5 9 9m0-9-9 9" />
        </svg>
      </button>
      <div
        className="flex flex-col items-center max-w-[95vw] max-h-[95vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Screenshots vary in intrinsic size, so fill inside a
            viewport-sized box and let object-contain letterbox them. */}
        <div className="relative w-[95vw] h-[85vh]">
          <Image
            src={src}
            alt={alt ?? "Zoomed image"}
            fill
            sizes="95vw"
            className="object-contain"
          />
        </div>
        {caption && (
          <p className="mt-3 text-sm text-center text-gray-300">
            {caption}
          </p>
        )}
      </div>
    </div>
  );
}
