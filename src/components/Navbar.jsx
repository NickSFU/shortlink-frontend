import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("token");
    navigate("/login");
  }

  return (
    <header className="navbar">
      <Link to="/dashboard" className="logo">
        ShortLink
      </Link>

      <button className="secondary-button" onClick={handleLogout}>
        Выйти
      </button>
    </header>
  );
}

export default Navbar;