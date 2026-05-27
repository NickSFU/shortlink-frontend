import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../api/auth";

// страница авторизации пользователя
function LoginPage() {
  // хук для программного перехода между страницами
  const navigate = useNavigate();

  // email, который вводит пользователь
  const [email, setEmail] = useState("");

  // пароль который вводит пользователь
  const [password, setPassword] = useState("");

  // текст ошибки при неудачной авторизации
  const [error, setError] = useState("");

  // ошибка поля email
  const [emailError, setEmailError] = useState("");

  // ошибка поля password
  const [passwordError, setPasswordError] = useState("");

  // флаг загрузки чтобы блокировать кнопку во время запроса
  const [loading, setLoading] = useState(false);

  function validateEmail(value) {
    const emailValue = value.trim();

    if (!emailValue) {
      return "Введите email";
    }

    const emailRegexp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegexp.test(emailValue)) {
      return "Введите корректный email";
    }

    return "";
  }

  function validatePassword(value) {
    if (!value) {
      return "Введите пароль";
    }

    return "";
  }

  // обработка отправки формы входа
  async function handleSubmit(event) {
    event.preventDefault();

    // очищаем старые ошибки
    setError("");
    setEmailError("");
    setPasswordError("");

    const currentEmailError = validateEmail(email);
    const currentPasswordError = validatePassword(password);

    setEmailError(currentEmailError);
    setPasswordError(currentPasswordError);

    if (currentEmailError || currentPasswordError) {
      return;
    }

    // включаем состояние загрузки только после успешной проверки
    setLoading(true);

    try {
      // отправляем email и пароль на backend
      const data = await login({
        email: email.trim().toLowerCase(),
        password,
      });

      // сохраняем JWT-токен в localStorage
      // он будет использоваться для авторизованных запросов
      localStorage.setItem("token", data.token);

      // после успешного входа переводим пользователя в личный кабинет
      navigate("/dashboard");
    } catch {
      // показываем ошибку, если backend отклонил авторизацию
      setError("Неверный email или пароль");
    } finally {
      // выключаем состояние загрузки независимо от результата запроса
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      {/* форма авторизации */}
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Вход</h1>

        {/* отображение ошибки, если она есть */}
        {error && <p className="error">{error}</p>}

        {/* поле ввода email */}
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setEmailError("");
              setError("");
            }}
            required
          />
        </label>

        {emailError && <p className="error">{emailError}</p>}

        {/* поле ввода пароля */}
        <label>
          Пароль
          <input
            type="password"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              setPasswordError("");
              setError("");
            }}
            required
          />
        </label>

        {passwordError && <p className="error">{passwordError}</p>}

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