import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const navigate =
    useNavigate();

  const {
    user,
    logout,
  } = useAuth();

  const handleLogout = () => {
    logout();

    navigate("/login");
  };

  return (
    <header className="navbar">

      <div>

        <h2>
          Welcome Back 👋
        </h2>

        <p>
          {user?.name}
        </p>

      </div>

      <div
        style={{
          display: "flex",
          gap: "15px",
          alignItems:
            "center",
        }}
      >

        <div className="profile-badge">

          {user?.name?.charAt(
            0
          )}

        </div>

        <button
          className="logout-btn"
          onClick={
            handleLogout
          }
        >
          Logout
        </button>

      </div>

    </header>
  );
}

export default Navbar;