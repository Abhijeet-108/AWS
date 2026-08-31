import React from 'react';
import logo from '../assets/logo.png';
import ThemeToggle from './ThemeToggle';
import './Header.css';

const Header = () => {
  return (
    <header className="header glass">
      <div className="header-container">
        <div className="header-left">
          <img src={logo} alt="Logo" className="logo" />
          <span className="brand-name">EmpManager</span>
        </div>
        <div className="header-right">
          <nav className="nav-links">
            <a href="#" className="nav-link active">Dashboard</a>
            <a href="#" className="nav-link">Employees</a>
            <a href="#" className="nav-link">Reports</a>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};

export default Header;
