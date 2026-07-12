import { cn } from "@/lib/utils";

type ProductTitleProps = {
  title: string;
  brand: string;
  className?: string;
};

function ProductTitle({ title, brand, className }: ProductTitleProps) {
  return (
    <header className={cn("space-y-2", className)}>
      <p className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
        {brand}
      </p>
      <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
        {title}
      </h1>
    </header>
  );
}

export { ProductTitle };
