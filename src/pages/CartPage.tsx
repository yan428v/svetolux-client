import { Link } from "react-router-dom";
import { useCart } from "../cart/CartContext";

export default function CartPage() {
  const { items, setQuantity, remove, total } = useCart();

  if (items.length === 0) {
    return (
      <div>
        <h1>Корзина пуста</h1>
        <Link to="/">← В каталог</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>Корзина</h1>
      <table className="cart-table">
        <thead>
          <tr>
            <th>Товар</th>
            <th>Цена</th>
            <th>Кол-во</th>
            <th>Сумма</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {items.map((i) => (
            <tr key={i.product.id}>
              <td>
                <Link to={`/product/${i.product.id}`}>{i.product.name}</Link>
              </td>
              <td>{i.product.price.toFixed(2)} ₽</td>
              <td>
                <input
                  type="number"
                  min={1}
                  value={i.quantity}
                  onChange={(e) => setQuantity(i.product.id, Number(e.target.value))}
                />
              </td>
              <td>{(i.product.price * i.quantity).toFixed(2)} ₽</td>
              <td>
                <button type="button" className="btn-link" onClick={() => remove(i.product.id)}>
                  Удалить
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="cart-summary">
        <div>Итого: <strong>{total.toFixed(2)} ₽</strong></div>
        <Link to="/checkout" className="btn">Оформить заказ</Link>
      </div>
    </div>
  );
}
