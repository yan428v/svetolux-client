import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  fetchProductById,
  selectProductById,
  selectProductStatus,
} from "../store/productsSlice";
import { cartActions } from "../store/cartSlice";
import { selectCategoryName } from "../store/categoriesSlice";

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const productId: number = Number(id);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const product = useAppSelector(selectProductById(productId));
  const status = useAppSelector(selectProductStatus(productId));
  const categoryName: string = useAppSelector(
    selectCategoryName(product?.category_id ?? null),
  );
  const [quantity, setQuantity] = useState<number>(1);

  useEffect(() => {
    if (!product && status === "idle") {
      dispatch(fetchProductById(productId));
    }
  }, [dispatch, product, status, productId]);

  if (status === "loading") {
    return <p>Загрузка товара…</p>;
  }

  if (status === "failed" || (!product && status === "succeeded")) {
    return (
      <div>
        <p>Товар не найден.</p>
        <Link to="/">← В каталог</Link>
      </div>
    );
  }

  if (!product) {
    return null;
  }

  const handleAdd = (): void => {
    dispatch(cartActions.add({ product, quantity }));
    navigate("/cart");
  };

  return (
    <div className="product">
      <div className="product-image">
        <span>{product.base_type ?? "—"}</span>
        <small>{product.power_watts ?? 0} Вт</small>
      </div>
      <div className="product-info">
        <h1>{product.name}</h1>
        {product.description && <p className="product-desc">{product.description}</p>}
        <ul className="specs">
          <li>Категория: {categoryName}</li>
          <li>Мощность: {product.power_watts ?? 0} Вт</li>
          <li>Цоколь: {product.base_type ?? "—"}</li>
          <li>Цветовая температура: {product.color_temp ?? 0} K</li>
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
              onChange={(e) =>
                setQuantity(Math.max(1, Math.min(product.stock, Number(e.target.value))))
              }
            />
          </label>
          <button
            type="button"
            className="btn"
            disabled={product.stock <= 0}
            onClick={handleAdd}
          >
            {product.stock <= 0 ? "Нет в наличии" : "Добавить в корзину"}
          </button>
        </div>
      </div>
    </div>
  );
}
