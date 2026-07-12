export type JsonLdContext = "https://schema.org";

export type JsonLdBase = {
  "@context": JsonLdContext;
  "@type": string;
};

export type JsonLdOrganization = JsonLdBase & {
  "@type": "Organization";
  name: string;
  url: string;
  logo?: string;
  sameAs?: string[];
  contactPoint?: Array<{
    "@type": "ContactPoint";
    contactType: string;
    email?: string;
    telephone?: string;
    availableLanguage?: string[];
  }>;
};

export type JsonLdSearchAction = {
  "@type": "SearchAction";
  target: {
    "@type": "EntryPoint";
    urlTemplate: string;
  };
  "query-input": string;
};

export type JsonLdWebsite = JsonLdBase & {
  "@type": "WebSite";
  name: string;
  url: string;
  potentialAction?: JsonLdSearchAction;
};

export type JsonLdBreadcrumbItem = {
  "@type": "ListItem";
  position: number;
  name: string;
  item?: string;
};

export type JsonLdBreadcrumbList = JsonLdBase & {
  "@type": "BreadcrumbList";
  itemListElement: JsonLdBreadcrumbItem[];
};

export type JsonLdBrand = JsonLdBase & {
  "@type": "Brand";
  name: string;
};

export type JsonLdImageObject = JsonLdBase & {
  "@type": "ImageObject";
  url: string;
  name?: string;
  width?: number;
  height?: number;
};

export type JsonLdOffer = JsonLdBase & {
  "@type": "Offer";
  url: string;
  priceCurrency: string;
  price: string;
  availability: string;
  itemCondition?: string;
  seller?: {
    "@type": "Organization";
    name: string;
  };
  shippingDetails?: JsonLdShippingDetails;
  hasMerchantReturnPolicy?: JsonLdMerchantReturnPolicy;
};

export type JsonLdAggregateRating = JsonLdBase & {
  "@type": "AggregateRating";
  ratingValue: string;
  reviewCount: string;
  bestRating?: string;
  worstRating?: string;
};

export type JsonLdReview = JsonLdBase & {
  "@type": "Review";
  author: {
    "@type": "Person";
    name: string;
  };
  reviewRating: {
    "@type": "Rating";
    ratingValue: string;
    bestRating?: string;
  };
  name?: string;
  reviewBody?: string;
  datePublished?: string;
};

export type JsonLdMerchantReturnPolicy = JsonLdBase & {
  "@type": "MerchantReturnPolicy";
  applicableCountry: string;
  returnPolicyCategory: string;
  merchantReturnDays?: number;
  returnMethod?: string;
  returnFees?: string;
};

export type JsonLdShippingDetails = JsonLdBase & {
  "@type": "OfferShippingDetails";
  shippingRate?: {
    "@type": "MonetaryAmount";
    value: string;
    currency: string;
  };
  shippingDestination?: {
    "@type": "DefinedRegion";
    addressCountry: string;
  };
  deliveryTime?: {
    "@type": "ShippingDeliveryTime";
    handlingTime?: {
      "@type": "QuantitativeValue";
      minValue: number;
      maxValue: number;
      unitCode: string;
    };
    transitTime?: {
      "@type": "QuantitativeValue";
      minValue: number;
      maxValue: number;
      unitCode: string;
    };
  };
};

export type JsonLdProduct = JsonLdBase & {
  "@type": "Product";
  name: string;
  description: string;
  sku: string;
  url: string;
  image?: string | string[];
  brand?: JsonLdBrand;
  category?: string;
  offers?: JsonLdOffer;
  aggregateRating?: JsonLdAggregateRating;
  review?: JsonLdReview[];
};

export type JsonLdGraph = {
  "@context": JsonLdContext;
  "@graph": Array<
    | JsonLdOrganization
    | JsonLdWebsite
    | JsonLdBreadcrumbList
    | JsonLdProduct
    | JsonLdBrand
    | JsonLdImageObject
    | JsonLdCollectionPage
  >;
};

export type JsonLdListItem = {
  "@type": "ListItem";
  position: number;
  name: string;
  url?: string;
};

export type JsonLdItemList = {
  "@type": "ItemList";
  itemListElement: JsonLdListItem[];
};

export type JsonLdCollectionPage = JsonLdBase & {
  "@type": "CollectionPage";
  name: string;
  description: string;
  url: string;
  isPartOf?: {
    "@type": "WebSite";
    name: string;
    url: string;
  };
  mainEntity?: JsonLdItemList;
};

export type JsonLdValue =
  | JsonLdOrganization
  | JsonLdWebsite
  | JsonLdBreadcrumbList
  | JsonLdProduct
  | JsonLdBrand
  | JsonLdImageObject
  | JsonLdCollectionPage
  | JsonLdGraph;
