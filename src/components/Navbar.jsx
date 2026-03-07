import React from 'react';
import './Navbar.css';
import logo from '../assets/brand/logo.png';

export default function Navbar() {
  return (
    <nav className="navbar premium-navbar">
      <div className="navbar-inner container">
        <a href="/" className="navbar-logo">
          <img src={logo} alt="SS Solutions" />
        </a>

        <div className="navbar-links">
          <a href="https://sssolutionsltd.co.uk/book-staff/">Staffing</a>
          <a href="https://sssolutionsltd.co.uk/training/">Training</a>
          <a href="https://sssolutionsltd.co.uk/drug-alcohol-testing/">D&amp;A Testing</a>
          <a href="https://sssolutionsltd.co.uk/register/">Register</a>
        </div>

        <a href="https://sssolutionsltd.co.uk/book-staff/" className="navbar-cta">
          Book Staff
        </a>

        <button className="mobile-toggle" aria-label="Toggle menu">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
}
