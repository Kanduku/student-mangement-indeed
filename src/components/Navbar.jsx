import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(() => {
    // Load initial state from localStorage, default to false
    const storedState = localStorage.getItem("menuOpen");
    return storedState === "true";
  });

  // Update localStorage whenever menuOpen changes
  useEffect(() => {
    localStorage.setItem("menuOpen", menuOpen);
  }, [menuOpen]);

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <h2 className="navbar-title">Student Registration</h2>

      {/* Hamburger Button for Mobile */}
      <button
        className="hamburger"
        onClick={toggleMenu}
        aria-label="Toggle menu"
      >
        ☰
      </button>

      {/* Navigation Links */}
      <ul className={`navbar-links ${menuOpen ? "open" : ""}`}>
        <li><Link to="/" onClick={closeMenu}>Home</Link></li>
        <li><Link to="/course-types" onClick={closeMenu}>Course Types</Link></li>
        <li><Link to="/courses" onClick={closeMenu}>Courses</Link></li>
        <li><Link to="/course-offerings" onClick={closeMenu}>Course Offerings</Link></li>
        <li><Link to="/student-registrations" onClick={closeMenu}>Student Registrations</Link></li>
      </ul>
    </nav>
  );
}
