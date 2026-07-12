import Image from "next/image";

import { cn } from "@/lib/utils";

type ProductImageProps = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  priority?: boolean;
  className?: string;
};

function ProductImage({
  src,
  alt,
  width = 800,
  height = 800,
  priority = false,
  className,
}: ProductImageProps) {
  return (
    <div
      data-slot="product-image"
      className={cn(
        "bg-muted relative aspect-square w-full overflow-hidden rounded-lg",
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="size-full object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
    </div>
  );
}

export { ProductImage };
