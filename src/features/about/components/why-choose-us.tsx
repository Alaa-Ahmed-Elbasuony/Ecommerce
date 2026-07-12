import { AppContainer } from "@/components/layout/app-container";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import type { AboutWhyChooseUsContent } from "@/features/about/types";

type WhyChooseUsProps = {
  content: AboutWhyChooseUsContent;
};

function WhyChooseUs({ content }: WhyChooseUsProps) {
  return (
    <section
      data-slot="why-choose-us"
      aria-labelledby="why-choose-us-heading"
      className="py-16"
    >
      <AppContainer className="flex flex-col gap-8">
        <SectionHeading
          as="h2"
          title={content.title}
          description={content.description}
        />

        <ul
          aria-label="Reasons to choose us"
          className="grid list-none gap-4 sm:grid-cols-2"
        >
          {content.items.map((item) => (
            <li key={item.id}>
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="text-base">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{item.description}</CardDescription>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      </AppContainer>
    </section>
  );
}

export { WhyChooseUs };
