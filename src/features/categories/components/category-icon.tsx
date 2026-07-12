import {
  BookOpen,
  Cpu,
  Dumbbell,
  Headphones,
  Home,
  Laptop,
  Shirt,
  Smartphone,
  Sparkles,
  User,
  Watch,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";

const CATEGORY_ICON_MAP: Record<string, LucideIcon> = {
  cpu: Cpu,
  smartphone: Smartphone,
  laptop: Laptop,
  headphones: Headphones,
  shirt: Shirt,
  user: User,
  watch: Watch,
  home: Home,
  dumbbell: Dumbbell,
  sparkles: Sparkles,
  "book-open": BookOpen,
};

type CategoryIconProps = {
  name: string;
  className?: string;
  "aria-hidden"?: boolean;
};

function CategoryIcon({
  name,
  className,
  "aria-hidden": ariaHidden = true,
}: CategoryIconProps) {
  const Icon = CATEGORY_ICON_MAP[name] ?? Cpu;

  return (
    <Icon
      aria-hidden={ariaHidden}
      className={cn("size-5 shrink-0", className)}
    />
  );
}

export { CategoryIcon, CATEGORY_ICON_MAP };
