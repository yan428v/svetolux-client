import { useCallback, useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
  adminCreateProduct,
  adminDeleteProduct,
  adminGetCategories,
  adminGetProducts,
  adminUpdateProduct,
  clearToken,
} from "../../api/admin";
import type { ApiError, Category, Product, ProductInput } from "../../types";

type ProductForm = ProductInput & { id: number | null };

const EMPTY_FORM: ProductForm = {
  id: null,
  name: "",
  description: null,
  price: 0,
  image_url: null,
  category_id: null,
  power_watts: null,
  base_type: null,
  color_temp: null,
  stock: 0,
  is_active: true,
};

function toForm(product: Product): ProductForm {
  return { ...product, id: product.id };
}

function toInput(form: ProductForm): ProductInput {
  const { id: _id, ...input } = form;
  return input;
}

export default function AdminProductsPage() {
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<ProductForm | null>(null);

  const handleError = useCallback(
    (err: unknown): void => {
      const apiError = err as ApiError;
      if (apiError.status === 401) {
        clearToken();
        navigate("/admin/login", { replace: true });
        return;
      }
      setError(apiError.message ?? "Ошибка запроса");
    },
    [navigate],
  );

  const reload = useCallback(async (): Promise<void> => {
    try {
      const [list, cats] = await Promise.all([adminGetProducts(), adminGetCategories()]);
      setProducts(list);
      setCategories(cats);
    } catch (err) {
      handleError(err);
    }
  }, [handleError]);

  useEffect(() => {
    void reload();
  }, [reload]);

  const categoryName = (id: number | null): string =>
    categories.find((c) => c.id === id)?.name ?? "—";

  const update = <K extends keyof ProductForm>(key: K, value: ProductForm[K]): void => {
    setForm((prev) => (prev ? { ...prev, [key]: value } : prev));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    if (form === null) {
      return;
    }
    setError(null);
    try {
      if (form.id === null) {
        await adminCreateProduct(toInput(form));
      } else {
        await adminUpdateProduct(form.id, toInput(form));
      }
      setForm(null);
      await reload();
    } catch (err) {
      handleError(err);
    }
  };

  const handleDelete = async (id: number): Promise<void> => {
    if (!window.confirm("Удалить товар?")) {
      return;
    }
    setError(null);
    try {
      await adminDeleteProduct(id);
      await reload();
    } catch (err) {
      handleError(err);
    }
  };

  return (
    <div>
      <div className="admin-head">
        <h1>Товары</h1>
        <button type="button" className="btn" onClick={() => setForm({ ...EMPTY_FORM })}>
          Добавить товар
        </button>
      </div>
      {error && <div className="error">{error}</div>}

      {form && (
        <form className="form admin-form" onSubmit={handleSubmit}>
          <h2>{form.id === null ? "Новый товар" : `Редактирование #${form.id}`}</h2>
          <label>
            Название
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
            />
          </label>
          <label>
            Описание
            <input
              type="text"
              value={form.description ?? ""}
              onChange={(e) => update("description", e.target.value || null)}
            />
          </label>
          <label>
            Цена, ₽
            <input
              type="number"
              required
              min="0.01"
              step="0.01"
              value={form.price}
              onChange={(e) => update("price", Number(e.target.value))}
            />
          </label>
          <label>
            Остаток на складе
            <input
              type="number"
              required
              min="0"
              value={form.stock}
              onChange={(e) => update("stock", Number(e.target.value))}
            />
          </label>
          <label>
            Категория
            <select
              value={form.category_id ?? ""}
              onChange={(e) =>
                update("category_id", e.target.value ? Number(e.target.value) : null)
              }
            >
              <option value="">— без категории —</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Мощность, Вт
            <input
              type="number"
              min="0"
              value={form.power_watts ?? ""}
              onChange={(e) =>
                update("power_watts", e.target.value ? Number(e.target.value) : null)
              }
            />
          </label>
          <label>
            Цоколь
            <input
              type="text"
              value={form.base_type ?? ""}
              onChange={(e) => update("base_type", e.target.value || null)}
            />
          </label>
          <label>
            Цветовая температура, K
            <input
              type="number"
              min="0"
              value={form.color_temp ?? ""}
              onChange={(e) =>
                update("color_temp", e.target.value ? Number(e.target.value) : null)
              }
            />
          </label>
          <label>
            Ссылка на изображение
            <input
              type="text"
              value={form.image_url ?? ""}
              onChange={(e) => update("image_url", e.target.value || null)}
            />
          </label>
          <label className="admin-checkbox">
            <input
              type="checkbox"
              checked={form.is_active}
              onChange={(e) => update("is_active", e.target.checked)}
            />
            Активен
          </label>
          <div className="admin-form-actions">
            <button type="submit" className="btn">
              Сохранить
            </button>
            <button type="button" className="btn-link" onClick={() => setForm(null)}>
              Отмена
            </button>
          </div>
        </form>
      )}

      <table className="cart-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Название</th>
            <th>Категория</th>
            <th>Цена</th>
            <th>Остаток</th>
            <th>Активен</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{categoryName(p.category_id)}</td>
              <td>{p.price.toFixed(2)} ₽</td>
              <td>{p.stock}</td>
              <td>{p.is_active ? "да" : "нет"}</td>
              <td className="admin-row-actions">
                <button type="button" className="btn-link" onClick={() => setForm(toForm(p))}>
                  Изменить
                </button>
                <button type="button" className="btn-link" onClick={() => handleDelete(p.id)}>
                  Удалить
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
