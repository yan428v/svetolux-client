import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../cart/CartContext";
import type { CheckoutForm, DeliveryType } from "../types";

const INITIAL: CheckoutForm = {
  customer_name: "",
  customer_email: "",
  customer_phone: "",
  delivery_address: "",
  delivery_type: "delivery",
};

export default function CheckoutPage() {
  const { items, total, clear } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState<CheckoutForm>(INITIAL);

  if (items.length === 0) {
    return <p>Корзина пуста — оформлять нечего.</p>;
  }

  const update = <K extends keyof CheckoutForm>(key: K, value: CheckoutForm[K]): void => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    const orderId: number = Date.now();
    const orderTotal: number = total;
    const customerName: string = form.customer_name;
    clear();
    navigate(`/order/${orderId}`, { state: { total: orderTotal, customer_name: customerName } });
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
        <div className="cart-summary">
          <div>К оплате: <strong>{total.toFixed(2)} ₽</strong></div>
          <button type="submit" className="btn">Подтвердить</button>
        </div>
      </form>
    </div>
  );
}
