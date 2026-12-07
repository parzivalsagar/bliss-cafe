import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import { useCart } from "../context/CartContext";
import { getErrorMessage } from "../services/api";
import { formatPrice } from "../utils/format";

export default function CartPage() {
  const {
    cartItems,
    cartTotal,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    placeOrder,
  } = useCart();

  const [confirmation, setConfirmation] = useState("");
  const [error, setError] = useState("");

  async function handleCheckout() {
    setConfirmation("");
    setError("");

    if (cartItems.length === 0) {
      setError("Your cart is empty. Add a coffee before checkout.");
      return;
    }

    try {
      const order = await placeOrder();
      setConfirmation(
        `Order ${order._id} placed successfully. Your coffee is on the way!`,
      );
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Checkout failed. Please try again."));
    }
  }

  return (
    <Layout>
      <div id="cart-page">
        <div className="page-heading">
          <h1 id="cart-title">Your Cart</h1>
          <p id="cart-subtitle" className="section-text">
            Review your items and place your order.
          </p>
        </div>

        {confirmation && (
          <p id="order-confirmation" className="success-message" role="status">
            {confirmation}
          </p>
        )}

        {error && (
          <p id="cart-error" className="error-message" role="alert">
            {error}
          </p>
        )}

        {cartItems.length === 0 ? (
          <section id="empty-cart-message" className="empty-state">
            <p>Your cart is empty.</p>
            <Link id="empty-cart-menu-link" className="btn btn-primary" to="/menu">
              Browse Menu
            </Link>
          </section>
        ) : (
          <section id="cart-items" className="cart-items">
            <table id="cart-table" className="data-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Subtotal</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody id="cart-table-body">
                {cartItems.map((item) => (
                  <tr key={item.id} id={`cart-item-${item.id}`}>
                    <td id={`cart-product-${item.id}`}>{item.name}</td>
                    <td id={`cart-price-${item.id}`}>{formatPrice(item.price)}</td>
                    <td>
                      <div className="quantity-control">
                        <button
                          id={`decrease-qty-${item.id}`}
                          className="qty-btn"
                          type="button"
                          disabled={item.quantity === 1}
                          onClick={() => decreaseQuantity(item.id, item.quantity)}
                        >
                          -
                        </button>
                        <span id={`cart-quantity-${item.id}`} className="qty-value">
                          {item.quantity}
                        </span>
                        <button
                          id={`increase-qty-${item.id}`}
                          className="qty-btn"
                          type="button"
                          onClick={() => increaseQuantity(item.id, item.quantity)}
                        >
                          +
                        </button>
                      </div>
                    </td>
                    <td id={`cart-subtotal-${item.id}`}>{formatPrice(item.subtotal)}</td>
                    <td>
                      <button
                        id={`remove-from-cart-${item.id}`}
                        className="btn btn-danger"
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div id="cart-summary" className="cart-summary">
              <span className="summary-label">Total Amount</span>
              <strong id="cart-total" className="summary-total">
                {formatPrice(cartTotal)}
              </strong>
            </div>

            <button id="checkout-btn" className="btn btn-primary checkout-btn" type="button" onClick={handleCheckout}>
              Checkout
            </button>
          </section>
        )}
      </div>
    </Layout>
  );
}
