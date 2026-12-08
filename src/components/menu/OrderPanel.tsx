import { useState } from "react";
import { Minus, Plus, X, Trash2, ShoppingBag } from "lucide-react";
import { useOrder } from "../../context/OrderContext";

export default function OrderPanel() {
  const [isOpen, setIsOpen] = useState(false);

  const {
    order,
    updateQuantity,
    removeItem,
    clearOrder,
  } = useOrder();

  const itemCount = order.reduce(
    (total, entry) => total + entry.quantity,
    0
  );

  const totalPrice = order.reduce(
    (total, entry) =>
      total + entry.item.price * entry.quantity,
    0
  );

  if (itemCount === 0) return null;

  return (
    <>
      <button
        className="order-floating-button"
        onClick={() => setIsOpen(true)}
        type="button"
      >
        <ShoppingBag size={18} />
        <span>Your List</span>
        <span className="order-count">{itemCount}</span>
      </button>

      {isOpen && (
        <div
          className="order-overlay"
          onClick={() => setIsOpen(false)}
        >
          <section
            className="order-panel"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Your order list"
          >
            <header className="order-panel-header">
              <div>
                <span className="order-eyebrow">बैठक</span>
                <h2>Your List</h2>
                <p>
                  {itemCount} {itemCount === 1 ? "item" : "items"} selected
                </p>
              </div>

              <button
                className="order-close-button"
                onClick={() => setIsOpen(false)}
                aria-label="Close order list"
                type="button"
              >
                <X size={21} />
              </button>
            </header>

            <div className="order-panel-items">
              {order.map(({ item, quantity }) => (
                <article className="order-entry" key={item.id}>
                  <div className="order-entry-info">
                    <h3>{item.name}</h3>
                    <span>₹{item.price}</span>
                  </div>

                  <div className="order-entry-controls">
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.id, quantity - 1)
                      }
                      aria-label={`Decrease ${item.name} quantity`}
                    >
                      <Minus size={14} />
                    </button>

                    <span>{quantity}</span>

                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(item.id, quantity + 1)
                      }
                      aria-label={`Increase ${item.name} quantity`}
                    >
                      <Plus size={14} />
                    </button>

                    <button
                      type="button"
                      className="order-remove-button"
                      onClick={() => removeItem(item.id)}
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <footer className="order-panel-footer">
              <div className="order-total">
                <span>Estimated total</span>
                <strong>₹{totalPrice}</strong>
              </div>

              <button
                type="button"
                className="order-clear-button"
                onClick={clearOrder}
              >
                Clear list
              </button>

              <p>
                This is your selection list, not a confirmed order.
              </p>
            </footer>
          </section>
        </div>
      )}
    </>
  );
}