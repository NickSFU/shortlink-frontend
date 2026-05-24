import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../api/auth";

// страница регистрации пользователя
function RegisterPage() {
  // хук для программного перехода между страницами
  const navigate = useNavigate();

  // email который вводит пользователь
  const [email, setEmail] = useState("");

  // пароль который вводит пользователь
  const [password, setPassword] = useState("");

  // текст ошибки при неудачной регистрации
  const [error, setError] = useState("");

  // флаг загрузки, чтобы блокировать кнопку во время запроса
  const [loading, setLoading] = useState(false);

  // обработка отправки формы регистрации
  async function handleSubmit(event) {
    event.preventDefault();

    // очищаем старую ошибку и включаем состояние загрузки
    setError("");
    setLoading(true);

    try {
      // отправляем email и пароль на backend для создания пользователя
      await register({
        email,
        password,
      });

      // после успешной регистрации переводим пользователя на страницу входа
      navigate("/login");
    } catch {
      // показываем ошибку если регистрация не удалась
      setError("Не удалось зарегистрироваться");
    } finally {
      // выключаем состояние загрузки независимо от результата запроса
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      {/* форма регистрации */}
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Регистрация</h1>

        {/* отображение ошибки если она есть */}
        {error && <p className="error">{error}</p>}

        {/* поле ввода email */}
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </label>

        {/* поле ввода пароля */}
        <label>
          Пароль
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </label>

        {/* кнопка регистрации во время запроса блокируется */}
        <button type="submit" disabled={loading}>
          {loading ? "Регистрация..." : "Зарегистрироваться"}
        </button>

        {/* ссылка на страницу авторизации */}
        <p className="auth-switch">
          Уже есть аккаунт? <Link to="/login">Войти</Link>
        </p>
      </form>
    </main>
  );
}

export default RegisterPage;