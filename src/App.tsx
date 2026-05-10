import { useEffect } from "react";
import { Link, Outlet } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "./store/hooks";
import { selectCartCount } from "./store/cartSlice";
import { fetchCategories, selectCategoriesStatus } from "./store/categoriesSlice";

export default function App() {
  const dispatch = useAppDispatch();
  const count: number = useAppSelector(selectCartCount);
  const categoriesStatus = useAppSelector(selectCategoriesStatus);

  useEffect(() => {
    if (categoriesStatus === "idle") {
      dispatch(fetchCategories());
    }
  }, [dispatch, categoriesStatus]);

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
