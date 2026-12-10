
import type { MenuItem as MenuItemType } from "../../pages/types/menu";
import MenuItem from "./MenuItem";
import { getMenuItemImage } from "../../data/menuItemImages";

interface Props {
  items: MenuItemType[];
  emptyMessage?: string;
}

export default function MenuList({
  items,
  emptyMessage = "Dishes for this section will be added soon.",
}: Props) {
  if (items.length === 0) {
    return <p className="menu-empty-note">{emptyMessage}</p>;
  }

  return (
    <div className="menu-list">
      {items.map((item) => (
        <MenuItem
          key={item.id}
          item={{
            ...item,
            image: item.image ?? getMenuItemImage(item.name),
          }}
        />
      ))}
    </div>
  );
}
