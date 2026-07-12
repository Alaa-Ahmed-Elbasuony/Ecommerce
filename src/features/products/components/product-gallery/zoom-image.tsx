"use client";

import Image from "next/image";

import { cn } from "@/lib/utils";
import type { ProductImage } from "@/features/products/types";

type ZoomImageProps = {
  image: ProductImage;
  priority?: boolean;
  className?: string;
};

function ZoomImage({ image, priority = false, className }: ZoomImageProps) {
  return (
    <div
      data-slot="zoom-image"
      className={cn(
        "bg-muted group relative aspect-square w-full overflow-hidden rounded-xl",
        className,
      )}
    >
      <Image
        src={image.url}
        alt={image.alt}
        width={image.width}
        height={image.height}
        priority={priority}
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="size-full object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
    </div>
  );
}

export { ZoomImage };
