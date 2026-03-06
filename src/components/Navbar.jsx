import React from 'react';
import './Navbar.css';
import logo from '../assets/logo.png';

export default function Navbar() {
  return (
    <nav className="navbar premium-navbar">
      <div className="navbar-inner container">
        <a href="/" className="navbar-logo">
          <img src={logo} alt="SS Solutions" />
        </a>

        <div className="navbar-links">
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#process">Process</a>
          <a href="#contact">Contact</a>
          <a href="https://sssolutionsltd.co.uk/book-staff/" className="navbar-cta">
            Book Staff
          </a>
        </div>

        <button className="mobile-toggle" aria-label="Toggle menu">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
}
