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

  // ошибка поля email
  const [emailError, setEmailError] = useState("");

  // ошибка поля password
  const [passwordError, setPasswordError] = useState("");

  // флаг загрузки, чтобы блокировать кнопку во время запроса
  const [loading, setLoading] = useState(false);

  function validateEmail(value) {
    const emailValue = value.trim();

    if (!emailValue) {
      return "Введите email";
    }

    if (emailValue.length > 255) {
      return "Email слишком длинный";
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

  if (value.length < 8) {
    return "Пароль должен содержать минимум 8 символов";
  }

  if (new TextEncoder().encode(value).length > 72) {
    return "Пароль слишком длинный";
  }

  if (!/^[A-Za-z0-9!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]+$/.test(value)) {
    return "Пароль может содержать только латинские буквы, цифры и специальные символы";
  }

  if (!/[0-9]/.test(value)) {
    return "Пароль должен содержать хотя бы одну цифру";
  }

  return "";
}

  // обработка отправки формы регистрации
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
      // отправляем email и пароль на backend для создания пользователя
      await register({
        email: email.trim().toLowerCase(),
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