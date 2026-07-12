import { AboutHero } from "@/features/about/components/about-hero";
import { CompanyStory } from "@/features/about/components/company-story";
import { ContactCTA } from "@/features/about/components/contact-cta";
import { CoreValues } from "@/features/about/components/core-values";
import { FAQSection } from "@/features/about/components/faq-section";
import { MissionSection } from "@/features/about/components/mission-section";
import { StatisticsSection } from "@/features/about/components/statistics-section";
import { TeamSection } from "@/features/about/components/team-section";
import { TimelineSection } from "@/features/about/components/timeline-section";
import { VisionSection } from "@/features/about/components/vision-section";
import { WhyChooseUs } from "@/features/about/components/why-choose-us";
import type { AboutContent } from "@/features/about/types";

type AboutPageContentProps = {
  content: AboutContent;
};

function AboutPageContent({ content }: AboutPageContentProps) {
  return (
    <>
      <AboutHero content={content.hero} />
      <CompanyStory content={content.story} />
      <MissionSection content={content.mission} />
      <VisionSection content={content.vision} />
      <CoreValues content={content.coreValues} />
      <WhyChooseUs content={content.whyChooseUs} />
      <StatisticsSection
        title={content.statistics.title}
        description={content.statistics.description}
        items={content.statistics.items}
      />
      <TeamSection content={content.team} />
      <TimelineSection content={content.timeline} />
      <FAQSection content={content.faq} />
      <ContactCTA content={content.contactCta} />
    </>
  );
}

export { AboutPageContent };
