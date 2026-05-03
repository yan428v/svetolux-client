import { Link } from "react-router-dom";
import { PRODUCTS } from "../data/products";
import { useCart } from "../cart/CartContext";
import type { Product } from "../types";

function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  return (
    <div className="card">
      <Link to={`/product/${product.id}`} className="card-image">
        <span>{product.base_type}</span>
        <small>{product.power_watts} Вт</small>
      </Link>
      <Link to={`/product/${product.id}`} className="card-title">
        {product.name}
      </Link>
      <div className="card-price">{product.price.toFixed(2)} ₽</div>
      <button type="button" className="btn" onClick={() => add(product, 1)}>
        В корзину
      </button>
    </div>
  );
}

export default function CatalogPage() {
  return (
    <div>
      <div className="banner">
        <h1>Лампочки для дома и офиса</h1>
        <p>20 моделей в наличии: LED, накаливания, галогенные.</p>
      </div>
      <div className="grid">
        {PRODUCTS.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
