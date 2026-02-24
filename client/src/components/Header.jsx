import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn"); 
    navigate("/"); 
  };

  return (
    <header>
      <nav className="banner">
        <div className="navbar">
          <div className="nav-left">
            <img src="./logo.png" alt="Car Rental Logo" className="logo" />
          </div>
          <ul className="nav-center">
            <li><Link to="/">Home</Link></li>
            <li className="dropdown">
              <a href="#" className="services-link">Services</a>
              <ul className="dropdown-menu">
                <li>Daily Rentals</li>
                <li>Weekly Rentals</li>
                <li>Monthly Rentals</li>
              </ul>
            </li>
            <li><Link to="/contact">Contact Us</Link></li>
            <li><Link to="/about">About Us</Link></li>
          </ul>
          <div className="nav-right">
            {isLoggedIn ? (
              <button onClick={handleLogout} className="login-btn">Logout</button>
            ) : (
              <Link to="/login" className="login-btn">Login</Link>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;