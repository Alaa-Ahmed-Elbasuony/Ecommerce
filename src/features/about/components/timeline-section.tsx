import { AppContainer } from "@/components/layout/app-container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { AboutTimelineContent } from "@/features/about/types";

type TimelineSectionProps = {
  content: AboutTimelineContent;
};

function TimelineSection({ content }: TimelineSectionProps) {
  return (
    <section
      data-slot="timeline-section"
      aria-labelledby="timeline-section-heading"
      className="py-16"
    >
      <AppContainer className="flex flex-col gap-8">
        <SectionHeading
          as="h2"
          title={content.title}
          description={content.description}
        />

        <ol
          aria-label="Company timeline"
          className="relative flex list-none flex-col gap-8 border-l border-border pl-8"
        >
          {content.items.map((item) => (
            <li key={item.id} className="relative">
              <span
                aria-hidden
                className="bg-primary absolute top-1.5 -left-[calc(2rem+0.3125rem)] size-2.5 rounded-full"
              />
              <time
                dateTime={item.year}
                className="text-primary text-sm font-semibold"
              >
                {item.year}
              </time>
              <h3 className="mt-1 text-lg font-semibold">{item.title}</h3>
              <p className="text-muted-foreground mt-1 text-sm text-pretty">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </AppContainer>
    </section>
  );
}

export { TimelineSection };
