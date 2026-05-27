import { Link, useNavigate } from "react-router-dom";

// верхняя панель приложения
function Navbar() {
  const navigate = useNavigate();

  // email сохраняется в localStorage после успешного входа
  const profileName = localStorage.getItem("email") || "Пользователь";

  // выход из аккаунта
  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("email");

    navigate("/login");
  }

  return (
    <header className="navbar">
      <Link to="/dashboard" className="logo">
        ShortLink
      </Link>

      <div className="navbar-user">
        <span className="profile-name">{profileName}</span>

        <button
          className="secondary-button logout-button"
          onClick={handleLogout}
        >
          Выйти
        </button>
      </div>
    </header>
  );
}

export default Navbar;