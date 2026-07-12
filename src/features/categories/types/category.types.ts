export type CategoryImage = {
  url: string;
  alt: string;
  width: number;
  height: number;
};

export type Category = {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: CategoryImage;
  banner: CategoryImage | null;
  icon: string;
  parentId: string | null;
  children: Category[];
  productCount: number;
  isFeatured: boolean;
  createdAt: string;
  updatedAt: string;
};

export type CategoryListResult = {
  items: Category[];
  totalItems: number;
};
