import { Check, Plus } from "lucide-react";
import type { MenuItem as MenuItemType, MenuVariant } from "../../pages/types/menu";
import { useOrder } from "../../context/OrderContext";
import { getMenuItemImage } from "../../data/menuItemImages";

interface Props {
  item: MenuItemType;
}

export default function MenuItem({ item }: Props) {
  const imageSrc = item.image ?? getMenuItemImage(item.name);

  const { order, addItem } = useOrder();

  const imageBox = (
    <div className="menu-item-image">
      {imageSrc && (
        <img src={imageSrc} alt={item.name} />
      )}
    </div>
  );

  if (item.variants && item.variants.length > 0) {
    const handleAddVariant = (variant: MenuVariant) => {
      addItem({
        id: `${item.id}::${variant.label}`,
        name: `${item.name} (${variant.label})`,
        price: variant.price,
        description: item.description,
        image: item.image,
      });
    };

    return (
      <div className="menu-item menu-item--variants">
        {imageBox}

        <div className="menu-item-content">
          <div className="menu-item-heading">
            <h3>{item.name}</h3>
            {item.description && <p>{item.description}</p>}
          </div>

          <div className="menu-variant-list">
            {item.variants.map((variant) => {
              const variantId = `${item.id}::${variant.label}`;
              const isAdded = order.some(
                (entry) => entry.item.id === variantId
              );

              return (
                <button
                  key={variant.label}
                  type="button"
                  className={`menu-variant-button ${isAdded ? "is-added" : ""}`}
                  onClick={() => handleAddVariant(variant)}
                  aria-label={`${isAdded ? "Already added" : "Add"} ${item.name} (${variant.label}) for ₹${variant.price} to your order list`}
                >
                  <span className="menu-variant-label">{variant.label}</span>
                  <span className="menu-variant-price">₹{variant.price}</span>
                  {isAdded ? <Check size={13} /> : <Plus size={13} />}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  const price = item.price ?? 0;
  const isAdded = order.some((entry) => entry.item.id === item.id);

  return (
    <button
      type="button"
      className={`menu-item menu-item-button ${isAdded ? "is-added" : ""}`}
      onClick={() =>
        addItem({
          id: item.id,
          name: item.name,
          price,
          description: item.description,
          image: item.image,
        })
      }
      aria-label={`${isAdded ? "Already added" : "Add"} ${item.name} to your order list`}
    >
      {imageBox}

      <div className="menu-item-content">
        <div className="menu-item-heading">
          <h3>{item.name}</h3>

          <span className="menu-item-price">₹{price}</span>
        </div>

        {item.description && <p>{item.description}</p>}

        <span className="menu-item-action">
          {isAdded ? (
            <>
              <Check size={13} />
              Added to your list
            </>
          ) : (
            "+ Add to your list"
          )}
        </span>
      </div>
    </button>
  );
}
