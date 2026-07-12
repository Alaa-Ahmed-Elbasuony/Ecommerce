import type { ProductApiDto } from "@/features/products/api/product-api.types";

const PLACEHOLDER_IMAGE = "/products/placeholder.svg";

const COLOR_OPTIONS = [
  { id: "black", label: "Black", value: "#111111" },
  { id: "white", label: "White", value: "#f5f5f5" },
  { id: "navy", label: "Navy", value: "#1e3a5f" },
  { id: "red", label: "Red", value: "#c41e3a" },
] as const;

const SIZE_OPTIONS = ["XS", "S", "M", "L", "XL"] as const;

const STORAGE_OPTIONS = ["64GB", "128GB", "256GB", "512GB"] as const;

function createProductImage(seed: number, alt: string) {
  return {
    url: PLACEHOLDER_IMAGE,
    alt,
    width: 800,
    height: 800,
  };
}

function createMockSpecifications(
  category: string,
  brand: string,
): ProductApiDto["specifications"] {
  return [
    { key: "brand", value: brand },
    { key: "category", value: category },
    { key: "material", value: "Premium composite" },
    { key: "warranty", value: "2 years limited" },
    { key: "country-of-origin", value: "USA" },
  ];
}

function createMockAttributes(
  index: number,
  category: string,
): ProductApiDto["attributes"] {
  return [
    { key: "weight", label: "Weight", value: `${0.5 + (index % 5) * 0.2} kg` },
    { key: "dimensions", label: "Dimensions", value: `${20 + index % 10} x ${15 + index % 8} x ${5 + index % 4} cm` },
    { key: "category", label: "Category", value: category },
  ];
}

function createMockVariants(index: number): ProductApiDto["variants"] {
  const variants: ProductApiDto["variants"] = [
    {
      id: "color",
      type: "color",
      label: "Color",
      options: COLOR_OPTIONS.map((option, optionIndex) => ({
        ...option,
        available: optionIndex !== index % COLOR_OPTIONS.length,
      })),
    },
    {
      id: "size",
      type: "size",
      label: "Size",
      options: SIZE_OPTIONS.map((size, optionIndex) => ({
        id: size.toLowerCase(),
        label: size,
        value: size,
        available: optionIndex !== (index + 1) % SIZE_OPTIONS.length,
      })),
    },
  ];

  if (index % 2 === 0) {
    variants.push({
      id: "storage",
      type: "storage",
      label: "Storage",
      options: STORAGE_OPTIONS.map((storage, optionIndex) => ({
        id: storage.toLowerCase(),
        label: storage,
        value: storage,
        available: optionIndex !== index % STORAGE_OPTIONS.length,
      })),
    });
  }

  return variants;
}

function createMockProduct(index: number): ProductApiDto {
  const id = String(index + 1);
  const categories = [
    "Electronics",
    "Clothing",
    "Home & Garden",
    "Sports",
    "Beauty",
  ] as const;
  const brands = [
    "NovaTech",
    "UrbanWear",
    "HomeCraft",
    "ActivePro",
    "PureGlow",
  ] as const;
  const stockStatuses = [
    "in_stock",
    "low_stock",
    "out_of_stock",
    "preorder",
  ] as const;

  const category = categories[index % categories.length] ?? "Electronics";
  const brand = brands[index % brands.length] ?? "NovaTech";
  const stockStatus = stockStatuses[index % stockStatuses.length] ?? "in_stock";
  const basePrice = 19.99 + (index % 10) * 15;
  const hasDiscount = index % 3 === 0;
  const compareAtPrice = hasDiscount ? basePrice + 20 : null;
  const discountPercentage = hasDiscount ? 15 : null;
  const title = `${brand} ${category} Item ${id}`;

  return {
    id,
    slug: `${brand.toLowerCase()}-${category.toLowerCase().replace(/\s+/g, "-")}-${id}`,
    title,
    description: `Full description for ${title}. Built for everyday use with durable materials and a modern design that fits seamlessly into your lifestyle. This product delivers reliable performance, thoughtful craftsmanship, and a user experience designed for long-term satisfaction.`,
    shortDescription: `Premium ${category.toLowerCase()} from ${brand}.`,
    sku: `SKU-${id.padStart(5, "0")}`,
    brand,
    category,
    images: [
      createProductImage(index, `${title} front view`),
      createProductImage(index + 100, `${title} detail view`),
      createProductImage(index + 200, `${title} lifestyle view`),
      createProductImage(index + 300, `${title} packaging view`),
    ],
    thumbnail: PLACEHOLDER_IMAGE,
    currency: "USD",
    price: basePrice,
    compareAtPrice,
    discountPercentage,
    stockStatus,
    stockQuantity:
      stockStatus === "out_of_stock"
        ? 0
        : stockStatus === "low_stock"
          ? 5
          : 50 + (index % 20),
    averageRating: 3.5 + (index % 15) / 10,
    reviewCount: 10 + index * 3,
    specifications: createMockSpecifications(category, brand),
    attributes: createMockAttributes(index, category),
    variants: createMockVariants(index),
    tags: [category.toLowerCase(), brand.toLowerCase(), "featured"],
    createdAt: new Date(
      Date.UTC(2024, index % 12, (index % 28) + 1),
    ).toISOString(),
  };
}

export const MOCK_PRODUCTS: ProductApiDto[] = Array.from(
  { length: 48 },
  (_, index) => createMockProduct(index),
);

export function findMockProductBySlug(slug: string): ProductApiDto | undefined {
  return MOCK_PRODUCTS.find((product) => product.slug === slug);
}

export function findMockProductById(id: string): ProductApiDto | undefined {
  return MOCK_PRODUCTS.find((product) => product.id === id);
}

export function findMockProductsByIds(ids: string[]): ProductApiDto[] {
  const idSet = new Set(ids);

  return MOCK_PRODUCTS.filter((product) => idSet.has(product.id));
}

export function findMockRelatedProducts(
  slug: string,
  limit: number,
): ProductApiDto[] {
  const product = findMockProductBySlug(slug);

  if (!product) {
    return [];
  }

  return MOCK_PRODUCTS.filter(
    (candidate) =>
      candidate.slug !== slug && candidate.category === product.category,
  ).slice(0, limit);
}

export function createMockReviewsPreview(
  product: ProductApiDto,
  limit: number,
): {
  averageRating: number;
  reviewCount: number;
  items: Array<{
    id: string;
    authorName: string;
    rating: number;
    title: string;
    excerpt: string;
    createdAt: string;
  }>;
} {
  const reviewTitles = [
    "Exceeded expectations",
    "Great value for money",
    "Solid everyday choice",
    "Would recommend",
    "Impressive quality",
  ] as const;

  const reviewExcerpts = [
    "The build quality feels premium and it arrived exactly as described.",
    "Easy to use right out of the box with thoughtful details throughout.",
    "A dependable option that balances performance and price well.",
    "Looks great and performs consistently in daily use.",
    "Happy with the purchase and would buy again.",
  ] as const;

  const items = Array.from({ length: Math.min(limit, 3) }, (_, index) => ({
    id: `review-${product.id}-${index + 1}`,
    authorName: `Customer ${index + 1}`,
    rating: Math.min(5, Math.max(3, product.averageRating - 0.5 + index * 0.3)),
    title: reviewTitles[index % reviewTitles.length] ?? reviewTitles[0],
    excerpt: reviewExcerpts[index % reviewExcerpts.length] ?? reviewExcerpts[0],
    createdAt: new Date(
      Date.UTC(2025, index % 12, (index % 20) + 1),
    ).toISOString(),
  }));

  return {
    averageRating: product.averageRating,
    reviewCount: product.reviewCount,
    items,
  };
}
