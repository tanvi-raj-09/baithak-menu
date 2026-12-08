import type { MenuItem as MenuItemType } from "../../types/menu";
import MenuItem from "./MenuItem";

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
        <MenuItem key={item.id} item={item} />
      ))}
    </div>
  );
}
