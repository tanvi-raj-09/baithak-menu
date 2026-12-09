import { Link, NavLink, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import CategoryCard from "../components/menu/CategoryCard";
import MenuList from "../components/menu/MenuList";
import { menu } from "../data/menu";
import { getSubcategoryIcon } from "../data/subcategoryIcons";
import { subcategoryImages } from "../data/subcategoryImages.ts";

export default function SubcategoryMenu() {
  const { category, subcategory, option } = useParams < {
    category: string;
    subcategory: string;
    option?: string;
  } > ();

  const currentCategory = menu.find((item) => item.slug === category);
  const currentSubcategory = currentCategory?.subcategories.find(
    (sub) => sub.slug === subcategory
  );

  if (!currentCategory || !currentSubcategory) {
    return (
      <main className="page-shell placeholder-page">
        <h1>Menu section not found</h1>
        <Link to={currentCategory ? `/menu/${currentCategory.slug}` : "/"}>
          Back to menu
        </Link>
      </main>
    );
  }

  const nestedSubcategories = currentSubcategory.subcategories ?? [];
  const currentOption = option
    ? nestedSubcategories.find((nested) => nested.slug === option)
    : undefined;

  if (option && !currentOption) {
    return (
      <main className="page-shell placeholder-page">
        <h1>Option not found</h1>
        <Link to={`/menu/${currentCategory.slug}/${currentSubcategory.slug}`}>
          Back to {currentSubcategory.name}
        </Link>
      </main>
    );
  }

  const backHref = currentOption
    ? `/menu/${currentCategory.slug}/${currentSubcategory.slug}`
    : `/menu/${currentCategory.slug}`;

  const backLabel = currentOption
    ? `Back to ${currentSubcategory.name}`
    : `Back to ${currentCategory.name}`;

  const breadcrumbText = currentOption
    ? `${currentCategory.name} · ${currentSubcategory.name}`
    : currentCategory.name;

  const headingNumber = currentOption
    ? currentOption.id
    : currentSubcategory.id;

  const headingTitle = currentOption
    ? `${currentOption.name} ${currentSubcategory.name === "Biryanis" ? "Biryani" : ""}`.trim()
    : currentSubcategory.name;

  const sectionNote = currentOption
    ? currentOption.note
    : currentSubcategory.note;

  const showNestedCards = !currentOption && nestedSubcategories.length > 0;

  return (
    <main className="page-shell menu-page">
      <div className="menu-top-bar">
        <Link to={backHref} className="nav-back-link nav-back-link--inline">
          <ArrowLeft size={19} />
          <span>{backLabel}</span>
        </Link>
      </div>

      <section className="menu-category-section">
        <p className="menu-breadcrumb">{breadcrumbText}</p>

        <div className="menu-category-heading">
          <span className="menu-category-number">{headingNumber}.</span>
          <h2>{headingTitle}</h2>
          <span
            className={`dietary-mark dietary-mark--heading dietary-mark--${currentCategory.dietaryType}`}
            aria-hidden="true"
          />
        </div>

        {sectionNote && <p className="menu-section-note">{sectionNote}</p>}

        {currentOption ? (
          <nav
            className="category-navigation"
            aria-label={`${currentSubcategory.name} options`}
          >
            {nestedSubcategories.map((nested) => (
              <NavLink
                key={nested.id}
                to={`/menu/${currentCategory.slug}/${currentSubcategory.slug}/${nested.slug}`}
                className={({ isActive }) =>
                  `category-nav-link ${isActive ? "active" : ""}`
                }
              >
                {nested.name}
              </NavLink>
            ))}
          </nav>
        ) : (
          <nav
            className="category-navigation"
            aria-label={`${currentCategory.name} subcategories`}
          >
            {currentCategory.subcategories.map((sub) => (
              <NavLink
                key={sub.id}
                to={`/menu/${currentCategory.slug}/${sub.slug}`}
                className={({ isActive }) =>
                  `category-nav-link ${isActive ? "active" : ""}`
                }
              >
                {sub.name}
              </NavLink>
            ))}
          </nav>
        )}

        {showNestedCards ? (
          <div className="category-grid category-grid--two">
            {nestedSubcategories.map((nested) => {
              const itemCount = nested.items?.length ?? 0;
              return (
                <CategoryCard
                  key={nested.id}
                  to={`/menu/${currentCategory.slug}/${currentSubcategory.slug}/${nested.slug}`}
                  name={nested.name}
                  subtitle={
                    itemCount > 0
                      ? `${itemCount} ${itemCount === 1 ? "item" : "items"}`
                      : "View menu"
                  }
                  dietaryType={currentCategory.dietaryType}
                  // image={subcategoryImages[nested.slug] ?? nested.image}
                  image={
                    (currentCategory.slug === "vegetarian" ||
                      currentCategory.slug === "non-vegetarian")
                      ? subcategoryImages[currentCategory.slug]?.[nested.slug] ?? nested.image
                      : nested.image
                  }
                  indexLabel={nested.id}
                  Icon={getSubcategoryIcon(nested.slug)}
                />
              );
            })}
          </div>
        ) : (
          <MenuList
            items={
              currentOption
                ? (currentOption.items ?? [])
                : (currentSubcategory.items ?? [])
            }
            emptyMessage={`${headingTitle} menu will be added soon.`}
          />
        )}
      </section>
    </main>
  );
}
