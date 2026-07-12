import { AppContainer } from "@/components/layout/app-container";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import type { AboutStatisticItem } from "@/features/about/types";

type StatisticCardProps = {
  item: AboutStatisticItem;
};

function StatisticCard({ item }: StatisticCardProps) {
  return (
    <Card className="h-full text-center">
      <CardHeader className="items-center">
        <p className="text-primary text-3xl font-bold tracking-tight sm:text-4xl">
          {item.value}
        </p>
        <CardTitle className="text-base">{item.label}</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription>{item.description}</CardDescription>
      </CardContent>
    </Card>
  );
}

type StatisticsSectionProps = {
  title: string;
  description: string;
  items: AboutStatisticItem[];
};

function StatisticsSection({ title, description, items }: StatisticsSectionProps) {
  return (
    <section
      data-slot="statistics-section"
      aria-labelledby="statistics-section-heading"
      className="border-border bg-muted/20 border-y py-16"
    >
      <AppContainer className="flex flex-col gap-8">
        <SectionHeading
          as="h2"
          title={title}
          description={description}
        />

        <ul
          aria-label="Company statistics"
          className="grid list-none gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {items.map((item) => (
            <li key={item.id}>
              <StatisticCard item={item} />
            </li>
          ))}
        </ul>
      </AppContainer>
    </section>
  );
}

export { StatisticCard, StatisticsSection };
