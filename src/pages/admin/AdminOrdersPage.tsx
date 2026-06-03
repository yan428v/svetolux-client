import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { adminGetOrders, adminUpdateOrderStatus, clearToken } from "../../api/admin";
import type { ApiError, OrderRead, OrderStatus } from "../../types";

const STATUS_LABELS: Record<OrderStatus, string> = {
  new: "Новый",
  processing: "В обработке",
  shipped: "Отправлен",
  completed: "Завершён",
  cancelled: "Отменён",
};

const STATUSES: OrderStatus[] = ["new", "processing", "shipped", "completed", "cancelled"];

export default function AdminOrdersPage() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState<OrderRead[]>([]);
  const [filter, setFilter] = useState<OrderStatus | "">("");
  const [error, setError] = useState<string | null>(null);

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
      const list = await adminGetOrders(filter === "" ? null : filter);
      setOrders(list);
    } catch (err) {
      handleError(err);
    }
  }, [filter, handleError]);

  useEffect(() => {
    void reload();
  }, [reload]);

  const handleStatusChange = async (id: number, status: OrderStatus): Promise<void> => {
    setError(null);
    try {
      const updated: OrderRead = await adminUpdateOrderStatus(id, status);
      setOrders((prev) => prev.map((o) => (o.id === id ? updated : o)));
    } catch (err) {
      handleError(err);
    }
  };

  return (
    <div>
      <div className="admin-head">
        <h1>Заказы</h1>
        <label className="admin-filter">
          Статус
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as OrderStatus | "")}
          >
            <option value="">Все</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {STATUS_LABELS[s]}
              </option>
            ))}
          </select>
        </label>
      </div>
      {error && <div className="error">{error}</div>}

      {orders.length === 0 ? (
        <p>Заказов нет.</p>
      ) : (
        orders.map((order) => (
          <div key={order.id} className="card admin-order">
            <div className="admin-order-head">
              <strong>Заказ #{order.id}</strong>
              <select
                value={order.status}
                onChange={(e) => handleStatusChange(order.id, e.target.value as OrderStatus)}
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {STATUS_LABELS[s]}
                  </option>
                ))}
              </select>
            </div>
            <div className="admin-order-customer">
              {order.customer_name} · {order.customer_email} · {order.customer_phone}
            </div>
            <div className="card-category">
              {order.delivery_type === "delivery"
                ? `Доставка: ${order.delivery_address ?? "—"}`
                : "Самовывоз"}
            </div>
            <ul className="specs">
              {order.items.map((item) => (
                <li key={item.id}>
                  {item.product_name} × {item.quantity} — {item.price.toFixed(2)} ₽
                </li>
              ))}
            </ul>
            <div className="card-price">Итого: {order.total_price.toFixed(2)} ₽</div>
          </div>
        ))
      )}
    </div>
  );
}
