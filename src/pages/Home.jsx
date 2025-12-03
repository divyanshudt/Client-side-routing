// src/pages/Home.jsx
import { Link } from "react-router-dom";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const featured = products.slice(0, 3);

  return (
    <div className="page">
      <section className="hero">
        <h1 className="hero-title">Upgrade your tech today 🔌</h1>
        <p className="hero-subtitle">
          Premium mobiles, laptops, audio & accessories – all at amazing
          Flipkart-style prices, in one place.
        </p>

        <div className="hero-actions">
          <Link to="/products" className="btn-primary">
            View All Products
          </Link>
          <a href="#featured" className="btn-outline">
            View Featured Deals
          </a>
        </div>

        <p className="hero-small">
          ✅ Secure payments &nbsp; • &nbsp; 🚚 Fast delivery &nbsp; • &nbsp; 💯 Genuine tech only
        </p>
      </section>

      <section className="section" id="featured">
        <div className="section-header">
          <h2 className="section-title">Featured Deals</h2>
          <Link to="/products" className="section-link">
            View all
          </Link>
        </div>

        <div className="products-grid">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
