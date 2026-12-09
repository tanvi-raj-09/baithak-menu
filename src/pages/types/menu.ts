export interface MenuVariant {
  label: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  description?: string;
  price?: number;
  variants?: MenuVariant[];
  image?: string;
}

export interface OrderItem {
  id: string;
  name: string;
  price: number;
  description?: string;
  image?: string;
}

export interface MenuSubcategory {
  id: string;
  slug: string;
  name: string;
  note?: string;
  image?: string;
  items?: MenuItem[];
  subcategories?: MenuSubcategory[];
}

export interface MenuCategory {
  id: string;
  slug: string;
  name: string;
  dietaryType: "veg" | "non-veg";
  subcategories: MenuSubcategory[];
}
