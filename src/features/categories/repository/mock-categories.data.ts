const PLACEHOLDER_IMAGE = "/products/placeholder.svg";

const BASE_DATE = "2024-01-15T10:00:00.000Z";
const UPDATED_DATE = "2025-06-01T14:30:00.000Z";

function createCategoryImage(name: string) {
  return {
    url: PLACEHOLDER_IMAGE,
    alt: `${name} category`,
    width: 800,
    height: 600,
  };
}

function createBannerImage(name: string) {
  return {
    url: PLACEHOLDER_IMAGE,
    alt: `${name} category banner`,
    width: 1600,
    height: 400,
  };
}

type CategorySeed = {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon: string;
  productCount: number;
  isFeatured: boolean;
  children?: CategorySeed[];
};

const CATEGORY_SEEDS: CategorySeed[] = [
  {
    id: "cat-electronics",
    slug: "electronics",
    name: "Electronics",
    description:
      "Discover the latest gadgets, devices, and tech accessories for work, entertainment, and everyday life.",
    icon: "cpu",
    productCount: 248,
    isFeatured: true,
    children: [
      {
        id: "cat-smartphones",
        slug: "smartphones",
        name: "Smartphones",
        description: "Latest smartphones from top brands with cutting-edge features.",
        icon: "smartphone",
        productCount: 64,
        isFeatured: false,
      },
      {
        id: "cat-laptops",
        slug: "laptops",
        name: "Laptops",
        description: "Powerful laptops for professionals, students, and creators.",
        icon: "laptop",
        productCount: 52,
        isFeatured: false,
      },
      {
        id: "cat-audio",
        slug: "audio",
        name: "Audio",
        description: "Headphones, speakers, and audio gear for every listening style.",
        icon: "headphones",
        productCount: 38,
        isFeatured: false,
      },
    ],
  },
  {
    id: "cat-clothing",
    slug: "clothing",
    name: "Clothing",
    description:
      "Shop stylish apparel for every occasion, from casual wear to formal attire.",
    icon: "shirt",
    productCount: 312,
    isFeatured: true,
    children: [
      {
        id: "cat-mens",
        slug: "mens",
        name: "Men's",
        description: "Contemporary menswear including shirts, pants, and outerwear.",
        icon: "user",
        productCount: 128,
        isFeatured: false,
      },
      {
        id: "cat-womens",
        slug: "womens",
        name: "Women's",
        description: "Trend-forward women's fashion for every season and style.",
        icon: "user",
        productCount: 142,
        isFeatured: false,
      },
      {
        id: "cat-accessories",
        slug: "accessories",
        name: "Accessories",
        description: "Bags, belts, scarves, and finishing touches for any outfit.",
        icon: "watch",
        productCount: 42,
        isFeatured: false,
      },
    ],
  },
  {
    id: "cat-home-garden",
    slug: "home-garden",
    name: "Home & Garden",
    description:
      "Transform your living space with furniture, decor, and outdoor essentials.",
    icon: "home",
    productCount: 186,
    isFeatured: false,
  },
  {
    id: "cat-sports",
    slug: "sports",
    name: "Sports",
    description:
      "Gear up for your active lifestyle with equipment, apparel, and accessories.",
    icon: "dumbbell",
    productCount: 154,
    isFeatured: false,
  },
  {
    id: "cat-beauty",
    slug: "beauty",
    name: "Beauty",
    description:
      "Premium skincare, makeup, and personal care products from trusted brands.",
    icon: "sparkles",
    productCount: 203,
    isFeatured: true,
  },
  {
    id: "cat-books",
    slug: "books",
    name: "Books",
    description:
      "Explore bestsellers, classics, and niche titles across every genre.",
    icon: "book-open",
    productCount: 97,
    isFeatured: false,
  },
];

function mapSeedToDto(
  seed: CategorySeed,
  parentId: string | null = null,
): import("@/features/categories/api/category-api.types").CategoryApiDto {
  const children = (seed.children ?? []).map((child) =>
    mapSeedToDto(child, seed.id),
  );

  return {
    id: seed.id,
    slug: seed.slug,
    name: seed.name,
    description: seed.description,
    image: createCategoryImage(seed.name),
    banner: seed.isFeatured ? createBannerImage(seed.name) : null,
    icon: seed.icon,
    parentId,
    children,
    productCount: seed.productCount,
    isFeatured: seed.isFeatured,
    createdAt: BASE_DATE,
    updatedAt: UPDATED_DATE,
  };
}

export const MOCK_CATEGORY_DTOS: import("@/features/categories/api/category-api.types").CategoryApiDto[] =
  CATEGORY_SEEDS.map((seed) => mapSeedToDto(seed));

export function findMockCategoryBySlug(
  slug: string,
): import("@/features/categories/api/category-api.types").CategoryApiDto | null {
  function search(
    categories: import("@/features/categories/api/category-api.types").CategoryApiDto[],
  ): import("@/features/categories/api/category-api.types").CategoryApiDto | null {
    for (const category of categories) {
      if (category.slug === slug) {
        return category;
      }

      const childMatch = search(category.children);

      if (childMatch) {
        return childMatch;
      }
    }

    return null;
  }

  return search(MOCK_CATEGORY_DTOS);
}

export function getMockFeaturedCategories(): import("@/features/categories/api/category-api.types").CategoryApiDto[] {
  function collectFeatured(
    categories: import("@/features/categories/api/category-api.types").CategoryApiDto[],
  ): import("@/features/categories/api/category-api.types").CategoryApiDto[] {
    return categories.flatMap((category) => {
      const featured = category.isFeatured ? [category] : [];
      return [...featured, ...collectFeatured(category.children)];
    });
  }

  return collectFeatured(MOCK_CATEGORY_DTOS);
}

export function getMockTopLevelCategories(): import("@/features/categories/api/category-api.types").CategoryApiDto[] {
  return MOCK_CATEGORY_DTOS;
}
