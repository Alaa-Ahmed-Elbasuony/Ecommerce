import { AppContainer } from "@/components/layout/app-container";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { AboutVisionContent } from "@/features/about/types";

type VisionSectionProps = {
  content: AboutVisionContent;
};

function VisionSection({ content }: VisionSectionProps) {
  return (
    <section
      data-slot="vision-section"
      aria-labelledby="vision-section-heading"
      className="py-16"
    >
      <AppContainer>
        <Card>
          <CardHeader>
            <CardTitle
              id="vision-section-heading"
              className="text-2xl font-semibold sm:text-3xl"
            >
              {content.title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription className="text-base sm:text-lg">
              {content.description}
            </CardDescription>
          </CardContent>
        </Card>
      </AppContainer>
    </section>
  );
}

export { VisionSection };
