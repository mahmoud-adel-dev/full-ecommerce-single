"use client"

import { useState } from "react"
import { HttpTypes } from "@medusajs/types"
import Image from "next/image"
import { ChevronLeft, ChevronRight, ShieldCheck, Sparkles, ZoomIn } from "lucide-react"

type ImageGalleryProps = {
  images: HttpTypes.StoreProductImage[]
}

const ImageGallery = ({ images }: ImageGalleryProps) => {
  const [selectedIndex, setSelectedIndex] = useState(0)

  if (!images || images.length === 0) {
    return (
      <div className="relative aspect-[3/4] w-full bg-stone-100 flex items-center justify-center text-stone-400">
        No images available
      </div>
    )
  }

  const activeImage = images[selectedIndex] || images[0]

  return (
    <div className="flex flex-col-reverse lg:flex-row gap-4 lg:gap-6 w-full items-start">
      {/* 1. Thumbnail Selector Strip (Vertical on desktop, Horizontal on mobile) */}
      {images.length > 1 && (
        <div className="flex lg:flex-col gap-3 overflow-x-auto lg:overflow-y-auto no-scrollbar w-full lg:w-24 shrink-0 pb-2 lg:pb-0">
          {images.map((image, index) => {
            const isSelected = selectedIndex === index
            return (
              <button
                key={image.id || index}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`View image ${index + 1}`}
                className={`relative aspect-[3/4] w-16 lg:w-20 overflow-hidden bg-stone-100 border transition-all duration-200 shrink-0 ${
                  isSelected
                    ? "border-[#c5a880] ring-1 ring-[#c5a880] opacity-100 shadow-sm"
                    : "border-stone-200/80 opacity-60 hover:opacity-100 hover:border-stone-400"
                }`}
              >
                {!!image.url && (
                  <Image
                    src={image.url}
                    alt={`Thumbnail ${index + 1}`}
                    fill
                    sizes="80px"
                    className="object-cover object-center"
                  />
                )}
              </button>
            )
          })}
        </div>
      )}

      {/* 2. Main Large Editorial Image Showcase */}
      <div className="relative aspect-[3/4] w-full flex-1 overflow-hidden bg-[#f4f2ed] border border-stone-200/70 group">
        {/* Editorial Badges */}
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/90 backdrop-blur-md border border-stone-200 text-[11px] font-medium tracking-[0.18em] uppercase text-stone-800 shadow-sm">
            <Sparkles className="w-3 h-3 text-[#c5a880]" />
            Atelier Milan
          </span>
        </div>

        {/* Active Hero Image */}
        {!!activeImage.url && (
          <Image
            key={activeImage.id || selectedIndex}
            src={activeImage.url}
            priority
            alt={`Product image ${selectedIndex + 1}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 55vw, 680px"
            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          />
        )}

        {/* Next / Previous arrows if multiple images */}
        {images.length > 1 && (
          <>
            <button
              onClick={() =>
                setSelectedIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
              }
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-white/80 backdrop-blur-md border border-stone-200 text-stone-800 hover:bg-white hover:text-black transition-all opacity-0 group-hover:opacity-100 shadow-sm"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() =>
                setSelectedIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
              }
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-white/80 backdrop-blur-md border border-stone-200 text-stone-800 hover:bg-white hover:text-black transition-all opacity-0 group-hover:opacity-100 shadow-sm"
            >
              <ChevronRight size={18} />
            </button>
          </>
        )}

        {/* Image index indicator */}
        {images.length > 1 && (
          <div className="absolute bottom-4 right-4 z-10 px-2.5 py-1 bg-black/60 backdrop-blur-md text-white text-[11px] tracking-widest font-mono">
            {selectedIndex + 1} / {images.length}
          </div>
        )}
      </div>
    </div>
  )
}

export default ImageGallery
