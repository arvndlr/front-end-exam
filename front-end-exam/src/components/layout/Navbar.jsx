// src/components/layout/Navbar.jsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/Navbar.css';
import dwarfImage from '../../assets/images/dwarf.jpg';

const Navbar = () => {
  const [isAccountDropdownOpen, setIsAccountDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false); // New state for mobile menu
  const navigate = useNavigate();

  const handleLogout = () => {
    // Redirect to the login page
    navigate('/');
  };

  const toggleAccountDropdown = () => {
    setIsAccountDropdownOpen(prev => !prev);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(prev => !prev);
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <span className="navbar-logo">
          Exam <span className="nav-bar-blue">track</span>
        </span>
      </div>
      
      {/* Hamburger menu button for mobile */}
      <button className="hamburger-menu" onClick={toggleMobileMenu}>
        <div className="bar"></div>
        <div className="bar"></div>
        <div className="bar"></div>
      </button>

      {/* The main nav links, shown conditionally */}
      <div className={`navbar-right ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="nav-item has-dropdown">
          <span>My Request</span>
          <span className="dropdown-arrow">▼</span>
        </div>
        <div className="nav-item has-dropdown">
          <span>Administration Tools</span>
          <span className="dropdown-arrow">▼</span>
        </div>
        
        {/* My Account Dropdown */}
        <div className="nav-item has-dropdown" onClick={toggleAccountDropdown}>
          <span className="my-account-avatar">
            <img src={dwarfImage} alt="Avatar" />
          </span>
          <span>My Account</span>
          <span className="dropdown-arrow">▼</span>
          
          {isAccountDropdownOpen && (
            <div className="dropdown-menu">
              <ul>
                <li>Profile</li>
                <li>Settings</li>
                <li onClick={handleLogout}>Logout</li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;