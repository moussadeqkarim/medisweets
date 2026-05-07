"use client";

import { useMemo, useState } from "react";
import { dictionary } from "@/lib/i18n";
import { products } from "@/lib/products";
import { cartMessage, singleProductMessage, whatsappUrl } from "@/lib/whatsapp";
import { CartIcon, WhatsAppIcon } from "./icons";

export function MenuClient({ lang }) {
  const t = dictionary(lang);
  const [activeTab, setActiveTab] = useState("sweets");
  const [quantities, setQuantities] = useState({});
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const visibleProducts = useMemo(
    () => products.filter((product) => product.category === activeTab),
    [activeTab]
  );

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  function quantityFor(id) {
    return quantities[id] || 1;
  }

  function updateQuantity(id, nextQuantity) {
    setQuantities((current) => ({
      ...current,
      [id]: Math.max(1, nextQuantity),
    }));
  }

  function addToCart(product) {
    const quantity = quantityFor(product.id);
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) {
        return current.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...current, { id: product.id, quantity }];
    });
    setQuantities((current) => ({ ...current, [product.id]: 1 }));
    setCartOpen(true);
  }

  function removeFromCart(productId) {
    setCart((current) => current.filter((item) => item.id !== productId));
  }

  return (
    <>
      <div className="menu-tabs" role="tablist" aria-label="Menu categories">
        <button
          className={`tab-button${activeTab === "sweets" ? " active" : ""}`}
          type="button"
          role="tab"
          aria-selected={activeTab === "sweets"}
          onClick={() => setActiveTab("sweets")}
        >
          {t.menu.sweets}
        </button>
        <button
          className={`tab-button${activeTab === "salty" ? " active" : ""}`}
          type="button"
          role="tab"
          aria-selected={activeTab === "salty"}
          onClick={() => setActiveTab("salty")}
        >
          {t.menu.salty}
        </button>
      </div>

      <div className="menu-grid" aria-live="polite">
        {visibleProducts.map((product) => {
          const name = t.products[product.id];
          const quantity = quantityFor(product.id);

          return (
            <article className="menu-card" key={product.id}>
              <img src={product.image} alt={`${name} - MediSweets`} loading="lazy" />
              <div className="menu-card-body">
                <h3>{name}</h3>
                <div className="price-row">
                  <span className="price">{product.price}</span>
                  <div className="quantity-control" aria-label="Quantity selector">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                    >
                      −
                    </button>
                    <output>{quantity}</output>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="card-actions">
                  <button className="add-button" type="button" onClick={() => addToCart(product)}>
                    {t.menu.add}
                  </button>
                  <a
                    className="quick-order"
                    href={whatsappUrl(singleProductMessage(t, product, quantity))}
                    target="_blank"
                    rel="noopener"
                  >
                    {t.menu.quick}
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <button className="cart-fab" type="button" aria-label="Open availability cart" onClick={() => setCartOpen(true)}>
        <CartIcon />
        <strong>{totalItems}</strong>
      </button>

      <aside className={`cart-panel${cartOpen ? " open" : ""}`} aria-hidden={!cartOpen}>
        <div className="cart-panel-inner">
          <div className="cart-header">
            <h2>{t.cart.title}</h2>
            <button className="cart-close" type="button" aria-label="Close cart" onClick={() => setCartOpen(false)}>
              ×
            </button>
          </div>
          <div className="cart-items">
            {cart.map((item) => {
              const product = products.find((entry) => entry.id === item.id);
              return (
                <div className="cart-line" key={item.id}>
                  <div>
                    <strong>{item.quantity}x {t.products[item.id]}</strong>
                    <small>{product.price}</small>
                  </div>
                  <button className="remove-line" type="button" onClick={() => removeFromCart(item.id)} aria-label={t.cart.remove}>
                    ×
                  </button>
                </div>
              );
            })}
            {!cart.length && <p className="cart-empty">{t.cart.empty}</p>}
          </div>
          <div className="cart-summary">
            <span>{t.cart.totalItems}</span>
            <strong>{totalItems}</strong>
          </div>
          <a
            className="button button-whatsapp cart-whatsapp"
            href={whatsappUrl(cartMessage(t, cart, products))}
            target="_blank"
            rel="noopener"
            aria-disabled={cart.length === 0 ? "true" : "false"}
          >
            <WhatsAppIcon />
            {t.cart.continue}
          </a>
        </div>
      </aside>
      {cartOpen && <button className="cart-backdrop" type="button" aria-label="Close cart" onClick={() => setCartOpen(false)} />}
    </>
  );
}
