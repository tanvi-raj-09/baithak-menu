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
    subtitle: "19 Subcategories",
    dietaryType: "veg",
    image: "/images/categories/images/11-roti-naan.jpg",
    Icon: Leaf,
  },
  {
    id: 2,
    slug: "non-vegetarian",
    name: "Non-Vegetarian",
    subtitle: "17 Subcategories",
    dietaryType: "non-veg",
    image: "/images/categories/images/03-tandoori-chicken.jpg",
    Icon: Drumstick,
  },
];
