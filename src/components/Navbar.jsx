import React, { useState } from 'react';
import './Navbar.css';
import logo from '../assets/brand/logo-with-bg.png';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar premium-navbar">
      <div className={`navbar-inner container ${menuOpen ? 'is-open' : ''}`}>
        <a href="/" className="navbar-logo">
          <img src={logo} alt="SS Solutions" />
          <span className="navbar-brand-copy">
            <strong>SS Solutions</strong>
            <span>Traffic Management Labour</span>
          </span>
        </a>

        <div className="navbar-links">
          <a href="https://sssolutionsltd.co.uk/book-staff/" onClick={closeMenu}>Staffing</a>
          <a href="https://sssolutionsltd.co.uk/training/" onClick={closeMenu}>Training</a>
          <a href="https://sssolutionsltd.co.uk/drug-alcohol-testing/" onClick={closeMenu}>D&amp;A Testing</a>
          <a href="https://sssolutionsltd.co.uk/register/" onClick={closeMenu}>Register</a>
          <a href="https://sssolutionsltd.co.uk/book-staff/" className="navbar-links-cta" onClick={closeMenu}>
            Book Staff
          </a>
        </div>

        <a href="https://sssolutionsltd.co.uk/book-staff/" className="navbar-cta">
          Book Staff
        </a>

        <button
          className={`mobile-toggle ${menuOpen ? 'is-open' : ''}`}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
}
