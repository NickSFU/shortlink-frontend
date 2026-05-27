import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../api/auth";

// страница авторизации пользователя
function LoginPage() {
  // хук для программного перехода между страницами
  const navigate = useNavigate();

  // email который вводит пользователь
  const [email, setEmail] = useState("");

  // пароль который вводит пользователь
  const [password, setPassword] = useState("");

  // текст ошибки при неудачной авторизации
  const [error, setError] = useState("");

  // флаг загрузки, чтобы блокировать кнопку во время запроса
  const [loading, setLoading] = useState(false);

  // обработка отправки формы авторизации
  async function handleSubmit(event) {
    event.preventDefault();

    // очищаем старую ошибку
    setError("");

    // включаем состояние загрузки
    setLoading(true);

    try {
      const normalizedEmail = email.trim().toLowerCase();

      // отправляем email и пароль на backend
      const data = await login({
        email: normalizedEmail,
        password,
      });

      // сохраняем JWT-токен и email пользователя
      localStorage.setItem("token", data.token);
      localStorage.setItem("email", normalizedEmail);

      // после успешного входа переводим пользователя в личный кабинет
      navigate("/dashboard");
    } catch {
      // показываем ошибку, если авторизация не удалась
      setError("Неверный email или пароль");

      // очищаем поля после неправильного email или пароля
      setEmail("");
      setPassword("");
    } finally {
      // выключаем состояние загрузки независимо от результата
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      {/* форма авторизации */}
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Вход</h1>

        {/* отображение ошибки если она есть */}
        {error && <p className="error">{error}</p>}

        {/* поле ввода email */}
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setError("");
            }}
            required
          />
        </label>

        {/* поле ввода пароля */}
        <label>
          Пароль
          <input
            type="password"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              setError("");
            }}
            required
          />
        </label>

        {/* кнопка входа во время запроса блокируется */}
        <button type="submit" disabled={loading}>
          {loading ? "Вход..." : "Войти"}
        </button>

        {/* ссылка на страницу регистрации */}
        <p className="auth-switch">
          Нет аккаунта? <Link to="/register">Зарегистрироваться</Link>
        </p>
      </form>
    </main>
  );
}

export default LoginPage;