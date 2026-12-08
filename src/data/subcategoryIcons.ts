import type { ElementType } from "react";
import {
  CakeSlice,
  ChefHat,
  CookingPot,
  CupSoda,
  Drumstick,
  Egg,
  Fish,
  Flame,
  Leaf,
  Salad,
  Sandwich,
  Soup,
  Sparkles,
  Utensils,
  UtensilsCrossed,
  Wheat,
} from "lucide-react";

const iconBySlug: Record<string, ElementType> = {
  // Veg subcategories
  soups: Soup,
  "veg-fried-table": Flame,
  "veg-chinese-table": Utensils,
  "veg-tandoori-table": Flame,
  "mushroom-special": Sparkles,
  "main-course-veg": CookingPot,
  "paneer-main-course": ChefHat,
  "mushroom-main-course": CookingPot,
  "veg-momos": Leaf,
  "veg-rolls": Sandwich,
  rice: Wheat,
  "veg-biryani": CookingPot,
  "roti-and-naan": Wheat,
  "salad-and-papad": Salad,
  raita: Soup,
  beverages: CupSoda,
  desserts: CakeSlice,

  // Non-veg subcategories
  "non-veg-chinese-table": UtensilsCrossed,
  "tandoori-table-chicken": Flame,
  "non-veg-tandoor": Drumstick,
  "fish-starters-boneless": Fish,
  "chicken-momos": Drumstick,
  "non-veg-rolls": Sandwich,
  biryanis: CookingPot,
  "non-veg-salad": Salad,
  "non-veg-roti-and-naan": Wheat,

  // Biryani options
  chicken: Drumstick,
  mutton: UtensilsCrossed,
  fish: Fish,
  egg: Egg,
};

export function getSubcategoryIcon(slug: string): ElementType {
  return iconBySlug[slug] ?? Utensils;
}
