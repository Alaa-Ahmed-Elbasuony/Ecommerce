"use client";

import { Menu, X } from "lucide-react";
import { useRef, useState } from "react";

import { NavLink } from "@/components/layout/nav-link";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { MAIN_NAV_ITEMS } from "@/shared/constants/navigation";
import { useBodyScrollLock } from "@/hooks/use-body-scroll-lock";
import { useEscapeKey } from "@/hooks/use-escape-key";
import { useFocusTrap } from "@/hooks/use-focus-trap";

function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useBodyScrollLock(isOpen);
  useEscapeKey(isOpen, () => setIsOpen(false));
  useFocusTrap(panelRef, isOpen);

  return (
    <div className="lg:hidden">
      <Button
        variant="ghost"
        size="icon"
        aria-expanded={isOpen}
        aria-controls="mobile-navigation-panel"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? <X aria-hidden /> : <Menu aria-hidden />}
      </Button>

      {isOpen ? (
        <div className="fixed inset-0 z-50">
          <button
            type="button"
            aria-label="Close navigation menu"
            className="bg-background/80 absolute inset-0 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
          <nav
            ref={panelRef}
            id="mobile-navigation-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="bg-background border-border absolute top-16 right-0 left-0 border-b shadow-lg"
          >
            <ul className="flex flex-col gap-1 p-4">
              {MAIN_NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <NavLink
                    href={item.href}
                    className="focus-visible:ring-ring block rounded-lg px-3 py-2 text-sm font-medium transition-colors outline-none focus-visible:ring-3"
                    activeClassName="bg-muted text-foreground"
                    inactiveClassName="text-muted-foreground hover:bg-muted hover:text-foreground"
                    onClick={() => setIsOpen(false)}
                  >
                    <span className="block">{item.label}</span>
                    {item.description ? (
                      <span className="text-muted-foreground mt-0.5 block text-xs font-normal">
                        {item.description}
                      </span>
                    ) : null}
                  </NavLink>
                </li>
              ))}
            </ul>
            <Separator />
            <p className="text-muted-foreground px-4 py-3 text-xs">
              Additional header actions will appear here in future releases.
            </p>
          </nav>
        </div>
      ) : null}
    </div>
  );
}

export { MobileNavigation };
