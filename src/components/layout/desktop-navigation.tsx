import Link from "next/link";

import { cn } from "@/lib/utils";
import { MAIN_NAV_ITEMS } from "@/shared/constants/navigation";

type DesktopNavigationProps = {
  className?: string;
};

function DesktopNavigation({ className }: DesktopNavigationProps) {
  return (
    <nav
      aria-label="Main navigation"
      className={cn("hidden items-center gap-1 lg:flex", className)}
    >
      <ul className="flex items-center gap-1">
        {MAIN_NAV_ITEMS.map((item) => (
          <li key={item.label}>
            <Link
              href={item.href}
              className="text-muted-foreground hover:text-foreground focus-visible:ring-ring rounded-md px-3 py-2 text-sm font-medium transition-colors outline-none focus-visible:ring-3"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export { DesktopNavigation };
