import type { MenuSubcategory } from "../../types/menu";
import MenuList from "./MenuList";

interface Props {
  subcategory: MenuSubcategory;
  selectedNestedSlug?: string | null;
  onSelectNested?: (slug: string | null) => void;
}

export default function MenuSection({
  subcategory,
  selectedNestedSlug = null,
  onSelectNested,
}: Props) {
  const nestedSubcategories = subcategory.subcategories ?? [];
  const hasNested = nestedSubcategories.length > 0;

  const visibleNested =
    hasNested && selectedNestedSlug
      ? nestedSubcategories.filter((item) => item.slug === selectedNestedSlug)
      : nestedSubcategories;

  return (
    <section
      className="menu-subcategory-section"
      aria-labelledby={`subcat-${subcategory.slug}`}
    >
      <div className="menu-subcategory-heading">
        <span className="menu-subcategory-number">{subcategory.id}.</span>
        <h3 id={`subcat-${subcategory.slug}`}>{subcategory.name}</h3>
      </div>

      {hasNested ? (
        <>
          <div
            className="nested-subcategory-navigation"
            role="tablist"
            aria-label={`${subcategory.name} options`}
          >
            <button
              type="button"
              role="tab"
              aria-selected={!selectedNestedSlug}
              className={`nested-nav-pill ${!selectedNestedSlug ? "active" : ""}`}
              onClick={() => onSelectNested?.(null)}
            >
              All {subcategory.name}
            </button>

            {nestedSubcategories.map((nested) => (
              <button
                key={nested.id}
                type="button"
                role="tab"
                aria-selected={selectedNestedSlug === nested.slug}
                className={`nested-nav-pill ${
                  selectedNestedSlug === nested.slug ? "active" : ""
                }`}
                onClick={() => onSelectNested?.(nested.slug)}
              >
                {nested.name}
              </button>
            ))}
          </div>

          <div className="nested-subcategory-groups">
            {visibleNested.map((nested) => (
              <div
                key={nested.id}
                className="nested-subcategory-group"
                aria-labelledby={`nested-${subcategory.slug}-${nested.slug}`}
              >
                <div className="nested-subcategory-heading">
                  <h4 id={`nested-${subcategory.slug}-${nested.slug}`}>
                    {nested.name}
                  </h4>
                </div>
                <MenuList
                  items={nested.items ?? []}
                  emptyMessage={`${nested.name} ${subcategory.name.toLowerCase()} options will be added soon.`}
                />
              </div>
            ))}
          </div>
        </>
      ) : (
        <MenuList items={subcategory.items ?? []} />
      )}
    </section>
  );
}
