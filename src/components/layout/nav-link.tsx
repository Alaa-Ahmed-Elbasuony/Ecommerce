"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";
import { isActiveNavHref } from "@/shared/constants/navigation";

type NavLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
  activeClassName?: string;
  inactiveClassName?: string;
};

function NavLink({
  href,
  className,
  activeClassName,
  inactiveClassName,
  children,
  ...props
}: NavLinkProps) {
  const pathname = usePathname();
  const isActive = isActiveNavHref(pathname, href);

  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={cn(className, isActive ? activeClassName : inactiveClassName)}
      {...props}
    >
      {children}
    </Link>
  );
}

export { NavLink };
