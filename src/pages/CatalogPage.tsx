import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  fetchProducts,
  selectAllProducts,
  selectProductsError,
  selectProductsListStatus,
} from "../store/productsSlice";
import { cartActions } from "../store/cartSlice";
import { selectCategoryName } from "../store/categoriesSlice";
import type { Product } from "../types";

function ProductCard({ product }: { product: Product }) {
  const dispatch = useAppDispatch();
  const categoryName: string = useAppSelector(selectCategoryName(product.category_id));
  return (
    <div className="card">
      <Link to={`/product/${product.id}`} className="card-image">
        <span>{product.base_type ?? "—"}</span>
        <small>{product.power_watts ?? 0} Вт</small>
      </Link>
      <Link to={`/product/${product.id}`} className="card-title">
        {product.name}
      </Link>
      <div className="card-category">{categoryName}</div>
      <div className="card-price">{product.price.toFixed(2)} ₽</div>
      <button
        type="button"
        className="btn"
        disabled={product.stock <= 0}
        onClick={() => dispatch(cartActions.add({ product, quantity: 1 }))}
      >
        {product.stock <= 0 ? "Нет в наличии" : "В корзину"}
      </button>
    </div>
  );
}

export default function CatalogPage() {
  const dispatch = useAppDispatch();
  const products: Product[] = useAppSelector(selectAllProducts);
  const status = useAppSelector(selectProductsListStatus);
  const error: string | null = useAppSelector(selectProductsError);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [dispatch, status]);

  return (
    <div>
      <div className="banner">
        <h1>Лампочки для дома и офиса</h1>
        <p>LED, накаливания, галогенные.</p>
      </div>
      {status === "loading" && <p>Загрузка каталога…</p>}
      {status === "failed" && <p className="error">Не удалось загрузить каталог: {error}</p>}
      {status === "succeeded" && (
        <div className="grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
