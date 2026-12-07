import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";
import { useProducts } from "./ProductContext";
import { placeOrderRequest } from "../services/orderService";

const CART_KEY = "brewbliss_cart";

const CartContext = createContext(null);

function readCart() {
  try {
    const stored = JSON.parse(localStorage.getItem(CART_KEY));
    if (!Array.isArray(stored)) return [];

    return stored
      .filter(
        (item) =>
          item &&
          Number.isFinite(Number(item.price)) &&
          Number(item.quantity) > 0 &&
          item.name,
      )
      .map((item) => ({
        id: Number(item.id),
        productId: item.productId || "",
        name: String(item.name),
        price: Number(item.price),
        quantity: Number(item.quantity),
      }));
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const { user } = useAuth();
  const { products } = useProducts();
  const [cart, setCart] = useState(readCart);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (products.length === 0) return;

    setCart((current) =>
      current.map((item) => {
        const product = products.find(
          (entry) => entry.displayId === item.id,
        );
        return product
          ? {
              ...item,
              productId: product._id,
              name: product.name,
              price: product.price,
            }
          : item;
      }),
    );
  }, [products]);

  const cartItems = cart;
  const cartCount = cart.reduce(
    (sum, item) => sum + (Number(item.quantity) || 0),
    0,
  );
  const cartTotal = cart.reduce(
    (sum, item) =>
      sum + (Number(item.price) || 0) * (Number(item.quantity) || 0),
    0,
  );

  function addToCart(productId) {
    const product = products.find((item) => item.displayId === Number(productId));
    if (!product) return;

    setCart((current) => {
      const existing = current.find((item) => item.id === product.displayId);
      if (existing) {
        return current.map((item) =>
          item.id === product.displayId
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [
        ...current,
        {
          id: product.displayId,
          productId: product._id,
          name: product.name,
          price: product.price,
          quantity: 1,
        },
      ];
    });
  }

  function increaseQuantity(productId) {
    setCart((current) =>
      current.map((item) =>
        item.id === Number(productId)
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      ),
    );
  }

  function decreaseQuantity(productId) {
    setCart((current) =>
      current.map((item) =>
        item.id === Number(productId)
          ? { ...item, quantity: Math.max(1, item.quantity - 1) }
          : item,
      ),
    );
  }

  function removeFromCart(productId) {
    setCart((current) => current.filter((item) => item.id !== Number(productId)));
  }

  async function placeOrder() {
    if (!user?.id) {
      throw new Error("Please log in again before checkout.");
    }

    const order = {
      userId: user.id,
      products: cart.map((item) => ({
        productId: item.productId,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      })),
      totalAmount: cartTotal,
      status: "Pending",
    };

    const response = await placeOrderRequest(order);
    setCart([]);
    return response.data.data;
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        cartItems,
        cartCount,
        cartTotal,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        placeOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
