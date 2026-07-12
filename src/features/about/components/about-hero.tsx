import Image from "next/image";

import { AppContainer } from "@/components/layout/app-container";
import type { AboutHeroContent } from "@/features/about/types";
import { cn } from "@/lib/utils";

type AboutHeroProps = {
  content: AboutHeroContent;
};

function AboutHero({ content }: AboutHeroProps) {
  return (
    <section
      data-slot="about-hero"
      aria-labelledby="about-hero-title"
      className="border-border bg-muted/30 border-b"
    >
      <AppContainer className="grid gap-8 py-16 lg:grid-cols-2 lg:items-center">
        <div className="flex flex-col gap-4">
          <p className="text-muted-foreground text-sm font-medium tracking-wide uppercase">
            {content.eyebrow}
          </p>
          <h1
            id="about-hero-title"
            className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
          >
            {content.title}
          </h1>
          <p className="text-muted-foreground text-base text-pretty sm:text-lg">
            {content.description}
          </p>
        </div>

        {content.image ? (
          <div
            className={cn(
              "bg-muted relative aspect-[4/3] overflow-hidden rounded-xl",
            )}
          >
            <Image
              src={content.image.url}
              alt={content.image.alt}
              width={content.image.width}
              height={content.image.height}
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="size-full object-cover"
            />
          </div>
        ) : null}
      </AppContainer>
    </section>
  );
}

export { AboutHero };
