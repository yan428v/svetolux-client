import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  fetchOrder,
  selectCurrentOrder,
  selectOrderError,
  selectOrderFetchStatus,
} from "../store/ordersSlice";

export default function ConfirmationPage() {
  const { id } = useParams<{ id: string }>();
  const orderId: number = Number(id);
  const dispatch = useAppDispatch();
  const order = useAppSelector(selectCurrentOrder);
  const status = useAppSelector(selectOrderFetchStatus);
  const error: string | null = useAppSelector(selectOrderError);

  useEffect(() => {
    if (!Number.isFinite(orderId)) return;
    if (!order || order.id !== orderId) {
      dispatch(fetchOrder(orderId));
    }
  }, [dispatch, orderId, order]);

  if (status === "loading") {
    return <p>Загрузка заказа…</p>;
  }

  if (status === "failed") {
    return (
      <div className="confirm">
        <h1>Заказ не найден</h1>
        <p>{error}</p>
        <Link to="/" className="btn">Вернуться в каталог</Link>
      </div>
    );
  }

  if (!order || order.id !== orderId) {
    return null;
  }

  return (
    <div className="confirm">
      <h1>Спасибо за заказ!</h1>
      <p>
        Номер заказа: <strong>#{order.id}</strong>
      </p>
      <p>{order.customer_name}, мы свяжемся с вами для подтверждения.</p>
      <p>Статус: <strong>{order.status}</strong></p>
      <table className="cart-table" style={{ margin: "16px auto", maxWidth: 600 }}>
        <thead>
          <tr>
            <th>Товар</th>
            <th>Цена</th>
            <th>Кол-во</th>
            <th>Сумма</th>
          </tr>
        </thead>
        <tbody>
          {order.items.map((i) => (
            <tr key={i.id}>
              <td>{i.product_name}</td>
              <td>{i.price.toFixed(2)} ₽</td>
              <td>{i.quantity}</td>
              <td>{(i.price * i.quantity).toFixed(2)} ₽</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>Сумма: <strong>{order.total_price.toFixed(2)} ₽</strong></p>
      <Link to="/" className="btn">Вернуться в каталог</Link>
    </div>
  );
}
