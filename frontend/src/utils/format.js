export function formatPrice(amount) {
  return `₹${amount}`;
}

const PRODUCT_IMAGES = {
  1: "/images/cappuccino.svg",
  2: "/images/espresso.svg",
  3: "/images/latte.svg",
  4: "/images/americano.svg",
  5: "/images/mocha.svg",
  6: "/images/cold-coffee.svg",
};

export function getProductImage(displayId) {
  return PRODUCT_IMAGES[displayId] || "/images/cappuccino.svg";
}
