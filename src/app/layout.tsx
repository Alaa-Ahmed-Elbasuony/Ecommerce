import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { SiteShell } from "@/components/layout/site-shell";
import { AppProviders } from "@/providers/app-providers";
import { baseMetadata } from "@/shared/config/metadata";
import { JsonLdScript } from "@/shared/seo/components/json-ld-script";
import {
  buildOrganizationSchema,
  buildWebsiteSchema,
} from "@/shared/seo/structured-data";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = baseMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen antialiased`}
      >
        <JsonLdScript
          id="organization-jsonld"
          data={buildOrganizationSchema()}
        />
        <JsonLdScript id="website-jsonld" data={buildWebsiteSchema()} />
        <AppProviders>
          <SiteShell>{children}</SiteShell>
        </AppProviders>
      </body>
    </html>
  );
}
