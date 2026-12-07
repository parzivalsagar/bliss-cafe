import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import { getErrorMessage } from "../services/api";
import { getOrdersRequest } from "../services/orderService";
import { formatPrice } from "../utils/format";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    getOrdersRequest()
      .then((response) => {
        if (active) setOrders(response.data.data);
      })
      .catch((requestError) => {
        if (active) setError(getErrorMessage(requestError, "Could not load orders."));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const orderRows = orders.flatMap((order, orderIndex) => {
    const items = Array.isArray(order.products) ? order.products : [];
    return items.map((item, itemIndex) => ({
      orderId: order._id,
      item,
      status: order.status,
      rowKey: `${orderIndex}-${itemIndex}`,
    }));
  });

  return (
    <Layout>
      <div id="orders-page">
        <div className="page-heading">
          <h1 id="orders-title">My Orders</h1>
          <p id="orders-subtitle" className="section-text">
            All orders stored in MongoDB are shown here.
          </p>
        </div>

        {loading && <p id="orders-loading" className="section-text">Loading orders...</p>}
        {error && <p id="orders-error" className="error-message">{error}</p>}

        {!loading && !error && orderRows.length === 0 ? (
          <section id="no-orders-message" className="empty-state">
            <p>You have not placed any orders yet.</p>
            <Link id="orders-menu-link" className="btn btn-primary" to="/menu">
              Browse Menu
            </Link>
          </section>
        ) : (
          !loading && (
            <section id="orders-list" className="orders-list">
              <table id="orders-table" className="data-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Product Name</th>
                    <th>Quantity</th>
                    <th>Total Amount</th>
                    <th>Order Status</th>
                  </tr>
                </thead>
                <tbody id="orders-table-body">
                  {orderRows.map((row) => (
                    <tr key={row.rowKey} id={`order-row-${row.rowKey}`}>
                      <td id={`order-id-${row.rowKey}`}>{row.orderId}</td>
                      <td id={`order-product-${row.rowKey}`}>{row.item.name}</td>
                      <td id={`order-quantity-${row.rowKey}`}>{row.item.quantity}</td>
                      <td id={`order-total-${row.rowKey}`}>
                        {formatPrice(row.item.price * row.item.quantity)}
                      </td>
                      <td id={`order-status-${row.rowKey}`} className="status-cell">
                        {row.status}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )
        )}
      </div>
    </Layout>
  );
}
