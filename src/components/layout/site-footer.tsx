import Link from "next/link";

import { AppContainer } from "@/components/layout/app-container";
import { Separator } from "@/components/ui/separator";
import { siteConfig } from "@/shared/config/metadata";
import { APP_ROUTES } from "@/shared/constants/app";
import { FOOTER_LINK_GROUPS } from "@/shared/constants/navigation";

function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-border bg-muted/30 border-t">
      <AppContainer className="py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <Link
              href={APP_ROUTES.home}
              className="text-lg font-semibold tracking-tight"
            >
              {siteConfig.name}
            </Link>
            <p className="text-muted-foreground text-sm text-pretty">
              A scalable storefront foundation with reusable UI and layout
              primitives.
            </p>
          </div>

          {FOOTER_LINK_GROUPS.map((group) => (
            <div key={group.title} className="space-y-3">
              <h2 className="text-sm font-semibold">{group.title}</h2>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                      aria-disabled={link.href === "#"}
                      tabIndex={link.href === "#" ? -1 : undefined}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-muted-foreground text-sm">
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </AppContainer>
    </footer>
  );
}

export { SiteFooter };
