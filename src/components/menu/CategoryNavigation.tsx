import { NavLink } from "react-router-dom";
import { menu } from "../../data/menu";

export default function CategoryNavigation() {
  return (
    <nav className="category-navigation" aria-label="Menu categories">
      {menu.map((category) => (
        <NavLink
          key={category.id}
          to={`/menu/${category.slug}`}
          className={({ isActive }) =>
            `category-nav-link ${isActive ? "active" : ""}`
          }
        >
          <span
            className={`dietary-mark dietary-mark--inline dietary-mark--${category.dietaryType}`}
            aria-hidden="true"
          />
          {category.name}
        </NavLink>
      ))}
    </nav>
  );
}
