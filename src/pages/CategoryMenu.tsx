import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import CategoryCard from "../components/menu/CategoryCard";
import CategoryNavigation from "../components/menu/CategoryNavigation";
import { menu } from "../data/menu";
import { getSubcategoryIcon } from "../data/subcategoryIcons";
import { subcategoryImages } from "../data/subcategoryImages";

export default function CategoryMenu() {
  const { category } = useParams < { category: string } > ();

  const currentCategory = menu.find((item) => item.slug === category);

  if (!currentCategory) {
    return (
      <main className="page-shell placeholder-page">
        <h1>Category not found</h1>
        <Link to="/">Back to categories</Link>
      </main>
    );
  }

  const categoryImageMap =
    subcategoryImages[
    currentCategory.slug as "vegetarian" | "non-vegetarian"
    ];

  return (
    <main className="page-shell menu-page">
      <div className="menu-top-bar">
        <Link to="/" className="nav-back-link nav-back-link--inline">
          <ArrowLeft size={19} />
          <span>Back to categories</span>
        </Link>
      </div>

      <section className="menu-category-section">
        <CategoryNavigation />

        <div className="category-grid">
          {currentCategory.subcategories.map((subcategory) => {
            const nestedCount = subcategory.subcategories?.length ?? 0;
            const itemCount = subcategory.items?.length ?? 0;

            const subtitle =
              nestedCount > 0
                ? `${nestedCount} options`
                : itemCount > 0
                  ? `${itemCount} ${itemCount === 1 ? "item" : "items"}`
                  : "View menu";

            return (
              <CategoryCard
                key={subcategory.id}
                to={`/menu/${currentCategory.slug}/${subcategory.slug}`}
                name={subcategory.name}
                subtitle={subtitle}
                dietaryType={currentCategory.dietaryType}
                image={
                  categoryImageMap?.[subcategory.slug] ?? subcategory.image
                }
                indexLabel={subcategory.id}
                Icon={getSubcategoryIcon(subcategory.slug)}
              />
            );
          })}
        </div>
      </section>
    </main>
  );
}
