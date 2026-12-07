import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import ProductCard from "../components/ProductCard";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useProducts } from "../context/ProductContext";

export default function HomePage() {
  const { user } = useAuth();
  const { addToCart } = useCart();
  const { products } = useProducts();
  const featuredProducts = products.slice(0, 4).map((product) => ({
    ...product,
    id: product.displayId,
  }));

  return (
    <Layout>
      <div id="home-page">
        <section id="welcome-message" className="welcome-section">
          <p id="welcome-greeting" className="eyebrow">
            Welcome{user?.name ? `, ${user.name}` : " to Brew Bliss Café"}
          </p>
          <h1 id="welcome-title">Your favorite coffee, made simple.</h1>
          <p id="welcome-text" className="section-text">
            Pick a cup from our menu, add it to your cart, and place an order in a few clicks.
          </p>
          <Link id="explore-menu-btn" className="btn btn-primary" to="/menu">
            Explore Menu
          </Link>
        </section>

        <section id="home-banner" className="home-banner">
          <h2 id="banner-title">Freshly brewed happiness, one cup at a time.</h2>
          <p id="banner-text">
            Brew Bliss Café brings warm coffee, quick service, and a simple ordering experience.
          </p>
        </section>

        <section id="featured-coffee" className="featured-section">
          <div className="section-heading">
            <h2 id="featured-title">Featured Coffee</h2>
            <Link id="view-all-menu-btn" className="text-link" to="/menu">
              View full menu
            </Link>
          </div>
          <div id="featured-items" className="product-grid">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product._id}
                product={{ ...product, id: product._id }}
                onAdd={addToCart}
                featured
              />
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
}
