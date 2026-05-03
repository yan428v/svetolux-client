import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { findProduct } from "../data/products";
import { useCart } from "../cart/CartContext";

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const productId: number = Number(id);
  const product = findProduct(productId);
  const { add } = useCart();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState<number>(1);

  if (!product) {
    return (
      <div>
        <p>Товар не найден.</p>
        <Link to="/">← В каталог</Link>
      </div>
    );
  }

  const handleAdd = (): void => {
    add(product, quantity);
    navigate("/cart");
  };

  return (
    <div className="product">
      <div className="product-image">
        <span>{product.base_type}</span>
        <small>{product.power_watts} Вт</small>
      </div>
      <div className="product-info">
        <h1>{product.name}</h1>
        <p className="product-desc">{product.description}</p>
        <ul className="specs">
          <li>Категория: {product.category}</li>
          <li>Мощность: {product.power_watts} Вт</li>
          <li>Цоколь: {product.base_type}</li>
          <li>Цветовая температура: {product.color_temp} K</li>
          <li>В наличии: {product.stock} шт.</li>
        </ul>
        <div className="product-price">{product.price.toFixed(2)} ₽</div>
        <div className="qty-row">
          <label>
            Количество
            <input
              type="number"
              min={1}
              max={product.stock}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
            />
          </label>
          <button type="button" className="btn" onClick={handleAdd}>
            Добавить в корзину
          </button>
        </div>
      </div>
    </div>
  );
}
