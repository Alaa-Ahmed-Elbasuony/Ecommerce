"use client";

import { cn } from "@/lib/utils";

import { PROFILE_LABELS, PROFILE_SECTIONS } from "@/features/profile/constants";
import type { ProfileSectionId } from "@/features/profile/types";

type ProfileNavigationProps = {
  activeSection: ProfileSectionId;
  onSectionChange: (section: ProfileSectionId) => void;
  className?: string;
};

function ProfileNavigation({
  activeSection,
  onSectionChange,
  className,
}: ProfileNavigationProps) {
  return (
    <nav
      aria-label={PROFILE_LABELS.navigationLabel}
      className={cn("space-y-1", className)}
    >
      <ul className="space-y-1">
        {PROFILE_SECTIONS.map((section) => {
          const isActive = section.id === activeSection;

          return (
            <li key={section.id}>
              <button
                type="button"
                onClick={() => onSectionChange(section.id)}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "hover:bg-muted focus-visible:ring-ring/50 w-full rounded-lg px-3 py-2 text-left text-sm transition-colors focus-visible:ring-3 focus-visible:outline-none",
                  isActive
                    ? "bg-muted text-foreground font-medium"
                    : "text-muted-foreground",
                )}
              >
                <span className="block">{section.label}</span>
                <span className="text-muted-foreground mt-0.5 block text-xs font-normal">
                  {section.description}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export { ProfileNavigation };
