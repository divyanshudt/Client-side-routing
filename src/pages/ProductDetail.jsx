// src/pages/ProductDetail.jsx
import { useParams, Link } from "react-router-dom";
import { products } from "../data/products";

const formatINR = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="page">
        <h2 className="hero-title">Product not found</h2>
        <Link to="/products" className="btn-primary">
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="page detail-layout">
      <div className="detail-image">
        <span role="img" aria-label="tech" className="detail-emoji">
          💻
        </span>
      </div>

      <div className="detail-body">
        <h2 className="detail-title">{product.name}</h2>

        <div className="product-rating">
          ⭐ {product.rating}{" "}
          <span className="product-reviews">
            ({product.reviews.toLocaleString("en-IN")} ratings)
          </span>
        </div>

        <div className="detail-price-block">
          <span className="product-price">{formatINR(product.price)}</span>
          <span className="product-mrp">₹{product.mrp.toLocaleString("en-IN")}</span>
          <span className="product-discount">{product.discount}% off</span>
        </div>

        <p className="detail-offer-text">
          Special price &nbsp;•&nbsp; Inclusive of all taxes &nbsp;•&nbsp; Free delivery on orders above ₹499
        </p>

        <div className="detail-buttons">
          <button className="btn-primary">Add to Cart</button>
          <button className="btn-outline">Buy Now</button>
        </div>

        <div className="detail-footer">
          <p>✔ 7-day replacement policy</p>
          <p>✔ 1 year brand warranty on device</p>
          <p>✔ Secure payments via UPI / Cards / Netbanking</p>
        </div>

        <Link to="/products" className="back-link">
          ← Back to all products
        </Link>
      </div>
    </div>
  );
}
