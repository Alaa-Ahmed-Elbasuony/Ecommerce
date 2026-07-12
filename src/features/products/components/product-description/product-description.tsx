import { cn } from "@/lib/utils";

type ProductDescriptionProps = {
  description: string;
  className?: string;
};

function ProductDescription({
  description,
  className,
}: ProductDescriptionProps) {
  return (
    <section
      data-slot="product-description"
      aria-labelledby="product-description-heading"
      className={cn("space-y-3", className)}
    >
      <h2 id="product-description-heading" className="text-lg font-semibold">
        Description
      </h2>
      <p className="text-muted-foreground text-sm leading-relaxed">
        {description}
      </p>
    </section>
  );
}

export { ProductDescription };
