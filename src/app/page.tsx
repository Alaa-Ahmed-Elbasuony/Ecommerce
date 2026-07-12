import type { Metadata } from "next";

import { AppContainer } from "@/components/layout/app-container";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/shared/config/metadata";
import { createHomeMetadata } from "@/shared/seo/metadata";

export const metadata: Metadata = createHomeMetadata();

export default function HomePage() {
  return (
    <AppContainer as="section" className="flex flex-col gap-12 py-16">
      <SectionHeading
        as="h1"
        eyebrow="Design System Ready"
        title={`${siteConfig.name} UI foundation is in place`}
        description="Reusable tokens, primitives, and layout components are configured. Feature modules such as authentication and catalog can now be added incrementally without restructuring the codebase."
        action={<Button disabled>Feature modules coming next</Button>}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Server-first rendering</CardTitle>
            <CardDescription>
              Routes default to Server Components for SEO, performance, and
              predictable data boundaries.
            </CardDescription>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Design tokens</CardTitle>
            <CardDescription>
              Colors, typography, spacing, motion, and layout tokens are
              centralized in CSS variables for consistent theming.
            </CardDescription>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Composable layout</CardTitle>
            <CardDescription>
              Header, footer, navigation, and container primitives provide a
              scalable shell for future ecommerce features.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground text-sm">
              Search, wishlist, cart, and account areas are reserved as
              non-functional placeholders.
            </p>
          </CardContent>
        </Card>
      </div>
    </AppContainer>
  );
}
