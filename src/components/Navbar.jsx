import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";

export default function Navbar({ fullName }) {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const [prevLocationKey, setPrevLocationKey] = useState(pathname + hash);

  // Automatically close mobile menu on route / hash change without setState in useEffect
  if (prevLocationKey !== pathname + hash) {
    setPrevLocationKey(pathname + hash);
    setIsOpen(false);
  }

  const isHomeActive = pathname === "/" && !hash;
  const isPostsActive = pathname === "/posts";
  const isEmployeesActive = pathname === "/employees";
  const isProjectsActive = pathname === "/" && hash === "#projects";
  const isContactActive = pathname === "/" && hash === "#contact";

  // Close mobile menu on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Close mobile menu if window is resized beyond mobile breakpoint
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 720) {
        setIsOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Prevent background scrolling when mobile menu is open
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

  return (
    <nav className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand" onClick={closeMenu}>
          {fullName}
        </Link>

        {/* Mobile menu toggle button */}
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

        {/* Navigation list (Desktop + Mobile overlay) */}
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
          </ul>
        </div>
      </div>
    </nav>
  );
}
