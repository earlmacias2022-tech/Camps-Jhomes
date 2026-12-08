import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/images/logo.png";
import { CloseIcon, MenuIcon } from "./Icons";
import "../styles/homepage.css";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#accommodations", label: "Accommodations" },
  { href: "#day-tour", label: "Day tour" },
  { href: "#gallery", label: "Gallery" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 36);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className={`navbar ${scrolled ? "is-scrolled" : ""}`}>
      <div className="navbar-container">
        <a href="#home" className="navbar-brand" aria-label="Camp J Homes home">
          <img src={logo} alt="Camp J Homes" className="navbar-logo-image" />
        </a>

        <nav className="navbar-links" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar-actions">
          <Link to="/login" className="navbar-admin-link">
            Admin login
          </Link>
          <a href="#contact" className="navbar-button">
            Book now
          </a>

          <button
            type="button"
            className="navbar-toggle"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          className="navbar-mobile-drawer"
          aria-label="Mobile navigation"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="navbar-mobile-footer">
            <Link
              to="/login"
              className="navbar-admin-mobile-link"
              onClick={() => setMenuOpen(false)}
            >
              Admin login
            </Link>
            <a
              href="#contact"
              className="navbar-mobile-cta"
              onClick={() => setMenuOpen(false)}
            >
              Book now
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
