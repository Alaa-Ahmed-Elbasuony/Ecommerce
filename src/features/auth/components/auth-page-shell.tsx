import Link from "next/link";
import { type ReactNode } from "react";

import { AppContainer } from "@/components/layout/app-container";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

type AuthPageShellProps = {
  title: string;
  description: string;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
};

function AuthPageShell({
  title,
  description,
  children,
  footer,
  className,
}: AuthPageShellProps) {
  return (
    <AppContainer
      as="section"
      className={cn("flex justify-center py-16", className)}
    >
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {children}
          {footer ? <div className="text-muted-foreground text-sm">{footer}</div> : null}
        </CardContent>
      </Card>
    </AppContainer>
  );
}

type AuthLinkProps = {
  href: string;
  children: ReactNode;
};

function AuthLink({ href, children }: AuthLinkProps) {
  return (
    <Link
      href={href}
      className="text-primary font-medium underline-offset-4 hover:underline"
    >
      {children}
    </Link>
  );
}

export { AuthLink, AuthPageShell };
