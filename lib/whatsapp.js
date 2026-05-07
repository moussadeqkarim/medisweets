export const WHATSAPP_NUMBER = "14167029208";

export function whatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function singleProductMessage(t, product, quantity) {
  return t.whatsapp.single
    .replace("{qty}", quantity)
    .replace("{name}", t.products[product.id])
    .replace("{price}", product.price);
}

export function cartMessage(t, cart, products) {
  if (!cart.length) return t.whatsapp.empty;

  const lines = cart.map((item) => {
    const product = products.find((entry) => entry.id === item.id);
    return `- ${item.quantity}x ${t.products[item.id]} (${product.price})`;
  });

  const total = cart.reduce((sum, item) => sum + item.quantity, 0);
  return `${t.whatsapp.start}\n${lines.join("\n")}\n${t.whatsapp.total.replace("{total}", total)}`;
}
