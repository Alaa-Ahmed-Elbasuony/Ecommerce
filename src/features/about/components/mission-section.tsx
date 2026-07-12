import { AppContainer } from "@/components/layout/app-container";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { AboutMissionContent } from "@/features/about/types";

type MissionSectionProps = {
  content: AboutMissionContent;
};

function MissionSection({ content }: MissionSectionProps) {
  return (
    <section
      data-slot="mission-section"
      aria-labelledby="mission-section-heading"
      className="border-border bg-muted/20 border-y py-16"
    >
      <AppContainer>
        <Card className="border-none bg-transparent shadow-none">
          <CardHeader className="px-0">
            <CardTitle
              id="mission-section-heading"
              className="text-2xl font-semibold sm:text-3xl"
            >
              {content.title}
            </CardTitle>
          </CardHeader>
          <CardContent className="px-0">
            <CardDescription className="text-base sm:text-lg">
              {content.description}
            </CardDescription>
          </CardContent>
        </Card>
      </AppContainer>
    </section>
  );
}

export { MissionSection };
