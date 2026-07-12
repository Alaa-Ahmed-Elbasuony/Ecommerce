import { AppContainer } from "@/components/layout/app-container";
import { SectionHeading } from "@/components/ui/section-heading";
import { FaqAccordion } from "@/features/about/components/faq-accordion";
import type { AboutFaqContent } from "@/features/about/types";

type FAQSectionProps = {
  content: AboutFaqContent;
  allowMultiple?: boolean;
};

function FAQSection({ content, allowMultiple = false }: FAQSectionProps) {
  return (
    <section
      data-slot="faq-section"
      aria-labelledby="faq-section-heading"
      className="py-16"
    >
      <AppContainer className="flex flex-col gap-8">
        <SectionHeading
          as="h2"
          title={content.title}
          description={content.description}
        />

        <FaqAccordion
          items={content.items}
          allowMultiple={allowMultiple}
          aria-label={content.title}
        />
      </AppContainer>
    </section>
  );
}

export { FAQSection };
