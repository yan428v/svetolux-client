import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { adminLogin, setToken } from "../../api/admin";
import type { ApiError } from "../../types";

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const token: string = await adminLogin(username, password);
      setToken(token);
      navigate("/admin", { replace: true });
    } catch (err) {
      const apiError = err as ApiError;
      setError(apiError.message ?? "Не удалось войти");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login">
      <h1>Панель управления</h1>
      <form className="form" onSubmit={handleSubmit}>
        <label>
          Логин
          <input
            type="text"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </label>
        <label>
          Пароль
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
        {error && <div className="error">{error}</div>}
        <button type="submit" className="btn" disabled={loading}>
          {loading ? "Вход…" : "Войти"}
        </button>
      </form>
    </div>
  );
}
