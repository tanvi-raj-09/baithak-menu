import { Leaf, Drumstick } from "lucide-react";

export interface CategorySummary {
  id: number;
  slug: string;
  name: string;
  subtitle: string;
  dietaryType: "veg" | "non-veg";
  image: string;
  Icon: typeof Leaf;
}

export const categories: CategorySummary[] = [
  {
    id: 1,
    slug: "vegetarian",
    name: "Vegetarian",
    subtitle: "17 Subcategories",
    dietaryType: "veg",
    image: "/images/categories/Pasta.png",
    Icon: Leaf,
  },
  {
    id: 2,
    slug: "non-vegetarian",
    name: "Non-Vegetarian",
    subtitle: "12 Subcategories",
    dietaryType: "non-veg",
    image: "/images/categories/Sandwich & Burger.jpg",
    Icon: Drumstick,
  },
];
