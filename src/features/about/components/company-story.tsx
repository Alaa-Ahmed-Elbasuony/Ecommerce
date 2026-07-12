import Image from "next/image";

import { AppContainer } from "@/components/layout/app-container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { AboutStoryContent } from "@/features/about/types";

type CompanyStoryProps = {
  content: AboutStoryContent;
};

function CompanyStory({ content }: CompanyStoryProps) {
  return (
    <section
      data-slot="company-story"
      aria-label={content.title}
      className="py-16"
    >
      <AppContainer className="grid gap-8 lg:grid-cols-2 lg:items-center">
        <div className="flex flex-col gap-6">
          <SectionHeading
            as="h2"
            title={content.title}
            className="[&>div]:space-y-0"
          />
          <div className="space-y-4">
            {content.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-muted-foreground text-base text-pretty"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {content.image ? (
          <div className="bg-muted relative aspect-[4/3] overflow-hidden rounded-xl">
            <Image
              src={content.image.url}
              alt={content.image.alt}
              width={content.image.width}
              height={content.image.height}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="size-full object-cover"
            />
          </div>
        ) : null}
      </AppContainer>
    </section>
  );
}

export { CompanyStory };
