import type { Metadata } from "next";

import { AppContainer } from "@/components/layout/app-container";
import { SectionHeading } from "@/components/ui/section-heading";
import { AddressBookPageContent } from "@/features/address-book/components/address-book-page-content";
import { ADDRESS_BOOK_LABELS } from "@/features/address-book/constants";
import { createAddressBookMetadata } from "@/shared/seo/metadata";

export const metadata: Metadata = createAddressBookMetadata();

export default function AddressBookPage() {
  return (
    <AppContainer as="section" className="flex flex-col gap-8 py-16">
      <SectionHeading
        as="h1"
        eyebrow={ADDRESS_BOOK_LABELS.eyebrow}
        title={ADDRESS_BOOK_LABELS.pageTitle}
        description={ADDRESS_BOOK_LABELS.pageDescription}
      />
      <AddressBookPageContent />
    </AppContainer>
  );
}
