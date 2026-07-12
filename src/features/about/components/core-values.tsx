import {
  Award,
  Eye,
  Globe,
  Lightbulb,
  type LucideIcon,
} from "lucide-react";

import { AppContainer } from "@/components/layout/app-container";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import type { AboutCoreValuesContent } from "@/features/about/types";

const VALUE_ICON_MAP: Record<string, LucideIcon> = {
  award: Award,
  eye: Eye,
  globe: Globe,
  lightbulb: Lightbulb,
};

type CoreValuesProps = {
  content: AboutCoreValuesContent;
};

function CoreValues({ content }: CoreValuesProps) {
  return (
    <section
      data-slot="core-values"
      aria-labelledby="core-values-heading"
      className="border-border bg-muted/20 border-y py-16"
    >
      <AppContainer className="flex flex-col gap-8">
        <SectionHeading
          as="h2"
          title={content.title}
          description={content.description}
        />

        <ul
          aria-label="Core values"
          className="grid list-none gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {content.items.map((item) => {
            const Icon = VALUE_ICON_MAP[item.icon] ?? Award;

            return (
              <li key={item.id}>
                <Card className="h-full">
                  <CardHeader>
                    <div
                      aria-hidden
                      className="bg-muted text-muted-foreground mb-2 flex size-10 items-center justify-center rounded-lg"
                    >
                      <Icon className="size-5" />
                    </div>
                    <CardTitle className="text-base">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{item.description}</CardDescription>
                  </CardContent>
                </Card>
              </li>
            );
          })}
        </ul>
      </AppContainer>
    </section>
  );
}

export { CoreValues };
