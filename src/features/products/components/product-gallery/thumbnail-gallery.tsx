"use client";

import Image from "next/image";

import { cn } from "@/lib/utils";
import type { ProductImage } from "@/features/products/types";

type ThumbnailGalleryProps = {
  images: ProductImage[];
  selectedIndex: number;
  onSelect: (index: number) => void;
  productTitle: string;
  className?: string;
};

function ThumbnailGallery({
  images,
  selectedIndex,
  onSelect,
  productTitle,
  className,
}: ThumbnailGalleryProps) {
  return (
    <div
      data-slot="thumbnail-gallery"
      role="tablist"
      aria-label={`${productTitle} image thumbnails`}
      className={cn("grid grid-cols-4 gap-2 sm:grid-cols-5", className)}
    >
      {images.map((image, index) => {
        const isSelected = index === selectedIndex;

        return (
          <button
            key={`${image.url}-${index}`}
            type="button"
            role="tab"
            aria-selected={isSelected}
            aria-controls="product-gallery-main-image"
            aria-label={`View image ${index + 1} of ${images.length}`}
            onClick={() => onSelect(index)}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight") {
                event.preventDefault();
                onSelect((index + 1) % images.length);
              }

              if (event.key === "ArrowLeft") {
                event.preventDefault();
                onSelect((index - 1 + images.length) % images.length);
              }
            }}
            className={cn(
              "bg-muted focus-visible:ring-ring relative aspect-square overflow-hidden rounded-lg border-2 transition-colors focus-visible:ring-2 focus-visible:outline-none",
              isSelected
                ? "border-foreground"
                : "border-transparent hover:border-muted-foreground/40",
            )}
          >
            <Image
              src={image.url}
              alt=""
              aria-hidden
              width={image.width}
              height={image.height}
              sizes="80px"
              className="size-full object-cover"
            />
          </button>
        );
      })}
    </div>
  );
}

export { ThumbnailGallery };
