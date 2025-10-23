import React, { useState } from "react";
import "./css/Navbar.css";
import logo from "../assets/20251023_143813.png";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-right">
        <img src={logo} alt="Renz Logo" className="brand-logo" />
      </div>

      <div className={`nav-left ${menuOpen ? "active" : ""}`}>
        <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
        <a href="#overview" onClick={() => setMenuOpen(false)}>Overview</a>
        <a href="#experience" onClick={() => setMenuOpen(false)}>Skills</a>
        <a href="#projects" onClick={() => setMenuOpen(false)}>Education</a>
      </div>

      <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
        <div className={`bar ${menuOpen ? "change" : ""}`}></div>
        <div className={`bar ${menuOpen ? "change" : ""}`}></div>
        <div className={`bar ${menuOpen ? "change" : ""}`}></div>
      </div>
    </nav>
  );
};

export default Navbar;
