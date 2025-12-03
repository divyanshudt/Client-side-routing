// src/pages/Products.jsx
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Products() {
  return (
    <div className="page">
      <div className="section-header">
        <h2 className="section-title">All Tech Products</h2>
        <p className="hero-subtitle">
          Mobiles, laptops, audio, accessories – hand-picked tech products.
        </p>
      </div>

      <div className="products-grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
