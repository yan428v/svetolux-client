import { Link, Outlet } from "react-router-dom";
import { useCart } from "./cart/CartContext";

export default function App() {
  const { items } = useCart();
  const count: number = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="layout">
      <header className="header">
        <Link to="/" className="logo">
          Светолюкс
        </Link>
        <nav>
          <Link to="/cart" className="cart-link">
            Корзина {count > 0 && <span className="cart-badge">{count}</span>}
          </Link>
        </nav>
      </header>
      <main className="main">
        <Outlet />
      </main>
      <footer className="footer">
        <p>© Завод лампочек «Светолюкс»</p>
        <p>+7 (495) 000-00-00 · info@svetolux.ru</p>
      </footer>
    </div>
  );
}
