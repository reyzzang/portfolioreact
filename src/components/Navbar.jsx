import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router";

export default function Navbar({ fullName }) {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(() =>
    JSON.parse(localStorage.getItem("user") || "null")
  );
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const [prevLocationKey, setPrevLocationKey] = useState(pathname + hash);

  if (prevLocationKey !== pathname + hash) {
    setPrevLocationKey(pathname + hash);
    setIsOpen(false);
  }

  useEffect(() => {
    const syncAuth = () => {
      setUser(JSON.parse(localStorage.getItem("user") || "null"));
    };
    window.addEventListener("authChange", syncAuth);
    window.addEventListener("storage", syncAuth);
    return () => {
      window.removeEventListener("authChange", syncAuth);
      window.removeEventListener("storage", syncAuth);
    };
  }, []);

  const isHomeActive = pathname === "/" && !hash;
  const isPostsActive = pathname === "/posts";
  const isEmployeesActive = pathname === "/employees";
  const isAuthActive = pathname === "/auth";
  const isProjectsActive = pathname === "/" && hash === "#projects";
  const isContactActive = pathname === "/" && hash === "#contact";

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 720) {
        setIsOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    closeMenu();
    navigate("/auth");
  };

  return (
    <nav className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand" onClick={closeMenu}>
          {fullName}
        </Link>

        <button
          type="button"
          className={`nav-toggle ${isOpen ? "active" : ""}`}
          onClick={toggleMenu}
          aria-label={isOpen ? "მენიუს დახურვა" : "მენიუს გახსნა"}
          aria-expanded={isOpen}
          aria-controls="nav-menu"
        >
          <span className="nav-toggle-bar"></span>
          <span className="nav-toggle-bar"></span>
          <span className="nav-toggle-bar"></span>
        </button>

        <div
          id="nav-menu"
          className={`nav-menu-wrapper ${isOpen ? "nav-menu-open" : ""}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeMenu();
          }}
        >
          <ul className="nav-links">
            <li>
              <Link
                to="/"
                className={isHomeActive ? "nav-active" : ""}
                onClick={closeMenu}
              >
                მთავარი
              </Link>
            </li>
            <li>
              <Link
                to="/posts"
                className={isPostsActive ? "nav-active" : ""}
                onClick={closeMenu}
              >
                სტატიები
              </Link>
            </li>
            <li>
              <Link
                to="/employees"
                className={isEmployeesActive ? "nav-active" : ""}
                onClick={closeMenu}
              >
                Employees
              </Link>
            </li>
            <li>
              <Link
                to="/#projects"
                className={isProjectsActive ? "nav-active" : ""}
                onClick={closeMenu}
              >
                პროექტები
              </Link>
            </li>
            <li>
              <Link
                to="/#contact"
                className={isContactActive ? "nav-active" : ""}
                onClick={closeMenu}
              >
                კონტაქტი
              </Link>
            </li>
            {user ? (
              <li>
                <button
                  type="button"
                  className="nav-logout-btn"
                  onClick={handleLogout}
                >
                  გასვლა ({user.firstName})
                </button>
              </li>
            ) : (
              <li>
                <Link
                  to="/auth"
                  className={isAuthActive ? "nav-active" : ""}
                  onClick={closeMenu}
                >
                  შესვლა / რეგისტრაცია
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}