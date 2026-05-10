import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  cartActions,
  selectCartItems,
  selectCartTotal,
} from "../store/cartSlice";
import {
  ordersActions,
  selectOrderError,
  selectOrderSubmitStatus,
  submitOrder,
} from "../store/ordersSlice";
import type { CheckoutForm, CreateOrderPayload, DeliveryType } from "../types";

const INITIAL: CheckoutForm = {
  customer_name: "",
  customer_email: "",
  customer_phone: "",
  delivery_address: "",
  delivery_type: "delivery",
};

export default function CheckoutPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const items = useAppSelector(selectCartItems);
  const total: number = useAppSelector(selectCartTotal);
  const status = useAppSelector(selectOrderSubmitStatus);
  const error: string | null = useAppSelector(selectOrderError);
  const [form, setForm] = useState<CheckoutForm>(INITIAL);

  useEffect(() => {
    return () => {
      dispatch(ordersActions.resetSubmit());
    };
  }, [dispatch]);

  if (items.length === 0 && status !== "loading") {
    return <p>Корзина пуста — оформлять нечего.</p>;
  }

  const update = <K extends keyof CheckoutForm>(key: K, value: CheckoutForm[K]): void => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    const payload: CreateOrderPayload = {
      customer_name: form.customer_name,
      customer_email: form.customer_email,
      customer_phone: form.customer_phone,
      delivery_type: form.delivery_type,
      delivery_address: form.delivery_type === "delivery" ? form.delivery_address : null,
      items: items.map((i) => ({ product_id: i.product.id, quantity: i.quantity })),
    };
    const result = await dispatch(submitOrder(payload));
    if (submitOrder.fulfilled.match(result)) {
      const orderId: number = result.payload.id;
      dispatch(cartActions.clear());
      navigate(`/order/${orderId}`);
    }
  };

  return (
    <div>
      <h1>Оформление заказа</h1>
      <form className="form" onSubmit={handleSubmit}>
        <label>
          ФИО
          <input
            type="text"
            required
            value={form.customer_name}
            onChange={(e) => update("customer_name", e.target.value)}
          />
        </label>
        <label>
          Email
          <input
            type="email"
            required
            value={form.customer_email}
            onChange={(e) => update("customer_email", e.target.value)}
          />
        </label>
        <label>
          Телефон
          <input
            type="tel"
            required
            pattern="\+?[0-9\s\-\(\)]{7,}"
            value={form.customer_phone}
            onChange={(e) => update("customer_phone", e.target.value)}
          />
        </label>
        <label>
          Способ получения
          <select
            value={form.delivery_type}
            onChange={(e) => update("delivery_type", e.target.value as DeliveryType)}
          >
            <option value="delivery">Курьер</option>
            <option value="pickup">Самовывоз</option>
          </select>
        </label>
        {form.delivery_type === "delivery" && (
          <label>
            Адрес доставки
            <input
              type="text"
              required
              value={form.delivery_address}
              onChange={(e) => update("delivery_address", e.target.value)}
            />
          </label>
        )}
        {status === "failed" && error && (
          <div className="error">Не удалось оформить заказ: {error}</div>
        )}
        <div className="cart-summary">
          <div>К оплате: <strong>{total.toFixed(2)} ₽</strong></div>
          <button type="submit" className="btn" disabled={status === "loading"}>
            {status === "loading" ? "Отправка…" : "Подтвердить"}
          </button>
        </div>
      </form>
    </div>
  );
}
