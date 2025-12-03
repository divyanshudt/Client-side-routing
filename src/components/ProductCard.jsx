// src/components/ProductCard.jsx
import { Link } from "react-router-dom";

const formatINR = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <div className="product-image">
        <span role="img" aria-label="tech">
          💻
        </span>
      </div>

      <div className="product-body">
        {product.tag && <span className="badge">{product.tag}</span>}

        <h3 className="product-title">{product.name}</h3>

        <div className="product-price-row">
          <span className="product-price">{formatINR(product.price)}</span>
          <span className="product-mrp">₹{product.mrp.toLocaleString("en-IN")}</span>
          <span className="product-discount">
            {product.discount}% off
          </span>
        </div>

        <div className="product-rating">
          ⭐ {product.rating}{" "}
          <span className="product-reviews">
            ({product.reviews.toLocaleString("en-IN")} ratings)
          </span>
        </div>

        <Link to={`/products/${product.id}`} className="btn-primary">
          View Details
        </Link>
      </div>
    </article>
  );
}
