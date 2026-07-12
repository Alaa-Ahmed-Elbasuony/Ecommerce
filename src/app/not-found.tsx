import type { Metadata } from "next";
import Link from "next/link";

import { AppContainer } from "@/components/layout/app-container";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { APP_ROUTES } from "@/shared/constants/app";
import { createNotFoundMetadata } from "@/shared/seo/metadata";

export const metadata: Metadata = createNotFoundMetadata();

export default function NotFound() {
  return (
    <AppContainer as="section" className="py-16">
      <EmptyState
        title="Page not found"
        description="The page you are looking for does not exist or may have been moved."
        action={
          <Link href={APP_ROUTES.home}>
            <Button>Back to home</Button>
          </Link>
        }
      />
    </AppContainer>
  );
}
