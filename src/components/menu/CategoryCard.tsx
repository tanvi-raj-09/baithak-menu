import { Link } from "react-router-dom";
import type { ElementType } from "react";
import { ArrowRight } from "lucide-react";

export interface CategoryCardProps {
  to: string;
  name: string;
  dietaryType: "veg" | "non-veg";
  Icon: ElementType;
  image?: string;
  subtitle?: string;
  indexLabel?: string;
}

export default function CategoryCard({
  to,
  name,
  dietaryType,
  Icon,
  image,
  subtitle,
  indexLabel,
}: CategoryCardProps) {
  return (
    <Link to={to} className="category-card">
      <div className="category-image">
        {image ? (
          <img src={image} alt={name} />
        ) : (
          <div
            className={`category-image-emblem category-image-emblem--${dietaryType}`}
          >
            {indexLabel && (
              <span className="category-emblem-index">{indexLabel}</span>
            )}
            <Icon className="category-emblem-icon" strokeWidth={1.5} />
          </div>
        )}

        <span
          className={`dietary-mark dietary-mark--${dietaryType}`}
          aria-hidden="true"
          title={dietaryType === "veg" ? "Vegetarian" : "Non-Vegetarian"}
        />
      </div>

      <div className="category-info">
        <div className="category-details">
          <Icon className="category-icon" strokeWidth={1.7} />

          <div>
            <h3>{name}</h3>
            {subtitle && <p className="category-subtitle">{subtitle}</p>}
          </div>
        </div>

        <ArrowRight className="category-arrow" strokeWidth={1.6} />
      </div>
    </Link>
  );
}
