import { formatPrice } from "../utils/format";

export default function ProductCard({ product, onAdd, featured = false }) {
  const cardId = featured ? `featured-product-${product.id}` : `product-card-${product.id}`;
  const buttonId = featured
    ? `featured-add-to-cart-${product.id}`
    : `add-to-cart-${product.id}`;

  return (
    <article id={cardId} className="product-card">
      <img
        id={`product-image-${product.id}`}
        className="product-image"
        src={product.image}
        alt={product.name}
      />
      <div className="product-card-body">
        <h3 id={`product-name-${product.id}`}>{product.name}</h3>
        <p id={`product-description-${product.id}`} className="product-description">
          {product.description}
        </p>
        <div className="product-card-footer">
          <span id={`product-price-${product.id}`} className="price">
            {formatPrice(product.price)}
          </span>
          <button
            id={buttonId}
            className="btn btn-primary"
            type="button"
            onClick={() => onAdd(product.id)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}
