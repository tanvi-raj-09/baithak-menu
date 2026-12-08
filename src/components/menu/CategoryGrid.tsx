import { categories } from "../../data/categories";
import CategoryCard from "./CategoryCard";

export default function CategoryGrid() {
  return (
    <div className="category-grid category-grid--two">
      {categories.map((category) => (
        <CategoryCard
          key={category.id}
          to={`/menu/${category.slug}`}
          name={category.name}
          subtitle={category.subtitle}
          dietaryType={category.dietaryType}
          image={category.image}
          Icon={category.Icon}
        />
      ))}
    </div>
  );
}
