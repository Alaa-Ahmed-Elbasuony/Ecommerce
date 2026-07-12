import Link from "next/link";

import { AppContainer } from "@/components/layout/app-container";
import { DesktopNavigation } from "@/components/layout/desktop-navigation";
import { HeaderActions } from "@/components/layout/header-actions";
import { MobileNavigation } from "@/components/layout/mobile-navigation";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { APP_ROUTES } from "@/shared/constants/app";
import { siteConfig } from "@/shared/config/metadata";

function SiteHeader() {
  return (
    <header className="border-border bg-background/95 sticky top-0 isolate z-sticky border-b backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <AppContainer className="flex h-16 items-center gap-4">
        <div className="flex min-w-0 flex-1 items-center gap-6">
          <Link
            href={APP_ROUTES.home}
            className="text-lg font-semibold tracking-tight"
          >
            {siteConfig.name}
          </Link>
          <DesktopNavigation />
        </div>

        <div className="flex items-center gap-1">
          <HeaderActions />
          <ThemeToggle />
          <MobileNavigation />
        </div>
      </AppContainer>
    </header>
  );
}

export { SiteHeader };
