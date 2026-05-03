import { Link, useLocation, useParams } from "react-router-dom";

type LocationState = {
  total: number;
  customer_name: string;
};

export default function ConfirmationPage() {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const state = location.state as LocationState | null;

  return (
    <div className="confirm">
      <h1>Спасибо за заказ!</h1>
      <p>
        Номер заказа: <strong>#{id}</strong>
      </p>
      {state && (
        <>
          <p>{state.customer_name}, мы свяжемся с вами для подтверждения.</p>
          <p>Сумма: <strong>{state.total.toFixed(2)} ₽</strong></p>
        </>
      )}
      <Link to="/" className="btn">Вернуться в каталог</Link>
    </div>
  );
}
