import React from "react";
import Header from "../components/Header";
import Footer from "../components/footer";
import "../style.css";

import LuxurySUV from "../assets/luxury suv.png";
import ExecutiveSedan from "../assets/executive.png";
import SportsCoupe from "../assets/coupe.png";

const Home = () => {
  const bookCar = (carName) => {
    window.location.href = `/book?car=${encodeURIComponent(carName)}`;
  };

  return (
    <>
      <Header />

      <section className="intro">
        <h1>Find Your Perfect Ride</h1>
        <p>
          We offer a wide range of vehicles to suit your needs. <br />
          Whether you're looking for a compact car, an SUV, or a luxury vehicle, we have you covered.
        </p>
        <div className="hero">
          <button className="btn-book" onClick={() => (window.location.href = "/book")}>
            Book Now
          </button>
          <button className="btn-details" onClick={() => (window.location.href = "/details")}>
            View Details
          </button>
        </div>
      </section>

      <main>
        <section className="services">
          <h2>Services</h2>
          <ul>
            <li>Daily Rentals</li>
            <li>Weekly Rentals</li>
            <li>Monthly Rentals</li>
          </ul>
        </section>
         </main>

        <section className="features">
          <div className="container">
            <h2>Why Rent With Us?</h2>
            <div className="feature-grid">
              <div className="feature-item">
                <div className="icon">🛡️</div>
                <h3>Fully Insured</h3>
                <p>Drive with peace of mind. All our rentals include comprehensive insurance.</p>
              </div>
              <div className="feature-item">
                <div className="icon">📞</div>
                <h3>24/7 Support</h3>
                <p>Stuck somewhere? Our roadside assistance is available around the clock.</p>
              </div>
              <div className="feature-item">
                <div className="icon">$</div>
                <h3>Best Prices</h3>
                <p>No hidden fees. We guarantee the most competitive rates in the market.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="fleet">
          <h2>Our Premium Fleet</h2>
          <div className="fleet-container">
            <div className="car-card">
              <div className="car-img">
                <img src={LuxurySUV} alt="Luxury SUV" />
              </div>
              <div className="car-info">
                <h3>Luxury SUV</h3>
                <p>Spacious & Powerful</p>
                <button className="btn-rent" onClick={() => bookCar("Luxury SUV")}>
                  Rent Now
                </button>
              </div>
            </div>

            <div className="car-card">
              <div className="car-img">
                <img src={ExecutiveSedan} alt="Executive Sedan" />
              </div>
              <div className="car-info">
                <h3>Executive Sedan</h3>
                <p>Comfort & Style</p>
                <button className="btn-rent" onClick={() => bookCar("Executive Sedan")}>
                  Rent Now
                </button>
              </div>
            </div>

            <div className="car-card">
              <div className="car-img">
                <img src={SportsCoupe} alt="Sports Coupe" />
              </div>
              <div className="car-info">
                <h3>Sports Coupe</h3>
                <p>Speed & Performance</p>
                <button className="btn-rent" onClick={() => bookCar("Sports Coupe")}>
                  Rent Now
                </button>
              </div>
            </div>
          </div>
        </section>
      

      <Footer />
    </>
  );
};

export default Home;