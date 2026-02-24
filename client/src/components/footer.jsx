
import React from "react";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h2>Car Rental Service</h2>
          <p>
            We offer a wide range of vehicles to suit your needs. Whether you're
            looking for a compact car, an SUV, or a luxury vehicle, we have you covered.
          </p>
        </div>

        <div className="footer-section">
          <h2>Quick Links</h2>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/contact">Contact Us</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h2>Our Services</h2>
          <ul>
            <li>Daily Rentals</li>
            <li>Weekly Rentals</li>
            <li>Monthly Rentals</li>
          </ul>
        </div>

        <div className="footer-section">
          <h2>Contact Us</h2>
          <p>Email: gibsontairus1099@gmail.com</p>
          <p>Phone: +254 798 255 335</p>
          <p>Location: Nairobi, Kenya</p>
          <div className="social-links">
            <a href="#">Facebook</a>
            <a href="#">Instagram</a>
            <a href="#">Twitter</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Car Rental Service. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;