"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";
import { ThumbnailGallery } from "@/features/products/components/product-gallery/thumbnail-gallery";
import { ZoomImage } from "@/features/products/components/product-gallery/zoom-image";
import type { Product } from "@/features/products/types";
import { getProductImageAlt } from "@/features/products/utils/product-display";

type ProductGalleryProps = {
  product: Product;
  className?: string;
};

function ProductGallery({ product, className }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedImage = product.images[selectedIndex] ?? {
    url: product.thumbnail,
    alt: getProductImageAlt(product, selectedIndex),
    width: 800,
    height: 800,
  };

  return (
    <section
      data-slot="product-gallery"
      aria-label={`${product.title} images`}
      className={cn("flex flex-col gap-4", className)}
    >
      <div
        id="product-gallery-main-image"
        role="tabpanel"
        aria-labelledby={`product-gallery-tab-${selectedIndex}`}
        aria-live="polite"
      >
        <ZoomImage image={selectedImage} priority />
      </div>

      {product.images.length > 1 ? (
        <ThumbnailGallery
          images={product.images}
          selectedIndex={selectedIndex}
          onSelect={setSelectedIndex}
          productTitle={product.title}
        />
      ) : null}
    </section>
  );
}

export { ProductGallery };
