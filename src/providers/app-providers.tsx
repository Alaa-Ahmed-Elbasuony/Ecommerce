"use client";

import { type ReactNode } from "react";

import { ProgressProvider } from "@/components/providers/progress-provider";
import { Toaster } from "@/components/ui/toast";
import { AuthSessionListener } from "@/features/auth/components/auth-session-listener";
import { QueryProvider } from "@/providers/query-provider";
import { ThemeProvider } from "@/providers/theme-provider";

type AppProvidersProps = Readonly<{
  children: ReactNode;
}>;

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <ThemeProvider>
      <QueryProvider>
        <ProgressProvider>
          <AuthSessionListener />
          {children}
          <Toaster />
        </ProgressProvider>
      </QueryProvider>
    </ThemeProvider>
  );
}
