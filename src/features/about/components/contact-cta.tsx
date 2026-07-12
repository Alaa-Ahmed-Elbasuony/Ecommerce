import Link from "next/link";

import { AppContainer } from "@/components/layout/app-container";
import { buttonVariants } from "@/components/ui/button";
import type { AboutContactCtaContent } from "@/features/about/types";
import { cn } from "@/lib/utils";

type ContactCTAProps = {
  content: AboutContactCtaContent;
};

function ContactCTA({ content }: ContactCTAProps) {
  return (
    <section
      data-slot="contact-cta"
      aria-labelledby="contact-cta-heading"
      className="border-border bg-muted/30 border-t py-16"
    >
      <AppContainer className="flex flex-col items-center gap-6 text-center">
        <h2
          id="contact-cta-heading"
          className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl"
        >
          {content.title}
        </h2>
        <p className="text-muted-foreground max-w-2xl text-base text-pretty">
          {content.description}
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href={content.primaryActionHref}
            className={cn(buttonVariants({ variant: "default" }))}
          >
            {content.primaryActionLabel}
          </Link>
          <Link
            href={content.secondaryActionHref}
            className={cn(buttonVariants({ variant: "outline" }))}
          >
            {content.secondaryActionLabel}
          </Link>
        </div>
      </AppContainer>
    </section>
  );
}

export { ContactCTA };
