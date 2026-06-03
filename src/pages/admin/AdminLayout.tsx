import { Link, Navigate, Outlet, useNavigate } from "react-router-dom";
import { clearToken, getToken } from "../../api/admin";

export default function AdminLayout() {
  const navigate = useNavigate();

  if (getToken() === null) {
    return <Navigate to="/admin/login" replace />;
  }

  const handleLogout = (): void => {
    clearToken();
    navigate("/admin/login", { replace: true });
  };

  return (
    <div className="layout">
      <header className="header">
        <span className="logo">Светолюкс · Панель</span>
        <nav className="admin-nav">
          <Link to="/admin">Товары</Link>
          <Link to="/admin/orders">Заказы</Link>
          <button type="button" className="btn-link admin-logout" onClick={handleLogout}>
            Выйти
          </button>
        </nav>
      </header>
      <main className="main">
        <Outlet />
      </main>
    </div>
  );
}
