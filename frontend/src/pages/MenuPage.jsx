import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";
import { useProducts } from "../context/ProductContext";

export default function MenuPage() {
  const { addToCart } = useCart();
  const { products, loading, error } = useProducts();

  return (
    <Layout>
      <div id="menu-page">
        <div className="page-heading">
          <h1 id="menu-title">Our Coffee Menu</h1>
          <p id="menu-subtitle" className="section-text">
            Choose your favorite and add it to your cart.
          </p>
          <Link id="menu-cart-link" className="text-link" to="/cart">
            Go to cart
          </Link>
        </div>

        {loading && <p id="menu-loading" className="section-text">Loading menu...</p>}
        {error && <p id="menu-error" className="error-message">{error}</p>}

        <section id="coffee-menu" className="product-grid">
          {products.map((product) => (
            <ProductCard
              key={product._id}
              product={{ ...product, id: product.displayId }}
              onAdd={addToCart}
            />
          ))}
        </section>
      </div>
    </Layout>
  );
}
