import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import type { OrderItem } from "../pages/types/menu";

interface OrderEntry {
  item: OrderItem;
  quantity: number;
}

interface OrderContextType {
  order: OrderEntry[];
  addItem: (item: OrderItem) => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  clearOrder: () => void;
}

const OrderContext = createContext < OrderContextType | undefined > (undefined);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [order, setOrder] = useState < OrderEntry[] > (() => {
    try {
      const savedOrder = sessionStorage.getItem("morrow-order");
      if (!savedOrder) return [];
      const parsed = JSON.parse(savedOrder);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(
        (entry): entry is OrderEntry =>
          typeof entry?.quantity === "number" &&
          typeof entry?.item?.id === "string" &&
          typeof entry?.item?.name === "string" &&
          typeof entry?.item?.price === "number"
      );
    } catch {
      return [];
    }
  });

  useEffect(() => {
    sessionStorage.setItem("morrow-order", JSON.stringify(order));
  }, [order]);

  const addItem = (item: OrderItem) => {
    setOrder((current) => {
      const alreadyAdded = current.some(
        (entry) => entry.item.id === item.id
      );

      if (alreadyAdded) return current;

      return [...current, { item, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity < 1) {
      removeItem(id);
      return;
    }

    setOrder((current) =>
      current.map((entry) =>
        entry.item.id === id ? { ...entry, quantity } : entry
      )
    );
  };

  const removeItem = (id: string) => {
    setOrder((current) =>
      current.filter((entry) => entry.item.id !== id)
    );
  };

  const clearOrder = () => setOrder([]);

  return (
    <OrderContext.Provider
      value={{
        order,
        addItem,
        updateQuantity,
        removeItem,
        clearOrder,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrder() {
  const context = useContext(OrderContext);

  if (!context) {
    throw new Error("useOrder must be used inside OrderProvider");
  }

  return context;
}
