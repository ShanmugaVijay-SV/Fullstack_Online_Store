import { Link, useNavigate } from "react-router-dom";
import { isLoggedIn, getUserRole, logout } from "../utils/auth";

function Navbar() {
  const navigate = useNavigate();
  const loggedIn = isLoggedIn();
  const role = getUserRole();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>
      <Link to="/">Home</Link>

      <span style={{ marginLeft: "20px" }}>
        {loggedIn ? (
          <>
            <span>
              {role === "admin" && <strong>Admin</strong>}
            </span>

            <button
              style={{ marginLeft: "10px" }}
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link style={{ marginLeft: "10px" }} to="/register">
              Register
            </Link>
          </>
        )}
      </span>
    </nav>
  );
}

export default Navbar;
