import Image from "next/image";

import { cn } from "@/lib/utils";

type CategoryImageProps = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  priority?: boolean;
  className?: string;
  sizes?: string;
};

function CategoryImage({
  src,
  alt,
  width = 800,
  height = 600,
  priority = false,
  className,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
}: CategoryImageProps) {
  return (
    <div
      data-slot="category-image"
      className={cn(
        "bg-muted relative aspect-[4/3] w-full overflow-hidden",
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        sizes={sizes}
        className="size-full object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
    </div>
  );
}

export { CategoryImage };
