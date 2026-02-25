import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const logout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/", { replace: true });
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
      <div className="container-fluid">

        {/* Hamburger LEFT */}
        <button
          className="navbar-toggler me-2"
          type="button"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Brand */}
        <Link className="navbar-brand fw-bold text-smart" to="/dashboard">Library Management</Link>

        {/* Collapsible Menu */}
        <div className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}>
          <ul className="navbar-nav ms-auto mt-3 mt-lg-0">

            <li className="nav-item">
              <Link
                className="nav-link"
                to="/dashboard"
                onClick={() => setIsOpen(false)}
              >
                Dashboard
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className="nav-link"
                to="/manage-books"
                onClick={() => setIsOpen(false)}
              >
                Manage Books
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className="nav-link"
                to="/issue-book"
                onClick={() => setIsOpen(false)}
              >
                Issue Book
              </Link>
            </li>

            <li className="nav-item mt-2 mt-lg-0 ms-lg-3">
              <button
                className="btn btn-outline-light btn-sm"
                onClick={logout}
              >
                Logout
              </button>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
