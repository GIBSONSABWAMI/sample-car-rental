import React from "react";
import Header from "../components/Header";
import Footer from "../components/footer";
import "../style.css";
import { ShieldCheck, BadgeDollarSign, PhoneCall, Clock, CalendarDays, CalendarCheck } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

const Home = () => {

  const fetchVehicles = async () => {
    return JSON.parse(localStorage.getItem("fakeVehicles")) || [];
  };

  const { data: vehicles = [], isLoading } = useQuery({
    queryKey: ["vehicles"],
    queryFn: fetchVehicles,
  });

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
          <ul className="services-list">
            <li>
              <Clock size={18} />
              Daily Rentals
            </li>
            <li>
              <CalendarDays size={18} />
              Weekly Rentals
            </li>
            <li>
              <CalendarCheck size={18} />
              Monthly Rentals
            </li>
          </ul>
        </section>
      </main>

      <section className="features">
        <div className="container">
          <h2>Why Rent With Us?</h2>
          <div className="feature-grid">
            <div className="feature-item">
              <div className="icon">
                <ShieldCheck size={40} strokeWidth={1.5} />
              </div>
              <h3>Fully Insured</h3>
              <p>Drive with peace of mind. All our rentals include comprehensive insurance.</p>
            </div>

            <div className="feature-item">
              <div className="icon">
                <PhoneCall size={40} strokeWidth={1.5} />
              </div>
              <h3>24/7 Support</h3>
              <p>Stuck somewhere? Our roadside assistance is available around the clock.</p>
            </div>

            <div className="feature-item">
              <div className="icon">
                <BadgeDollarSign size={40} strokeWidth={1.5} />
              </div>
              <h3>Best Prices</h3>
              <p>No hidden fees. We guarantee the most competitive rates in the market.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="fleet">
        <h2>Available Premium Fleet</h2>
        <div className="fleet-container">
          {isLoading ? (
            <p>Loading vehicles...</p>
          ) : vehicles.length === 0 ? (
            <p>No vehicles available at the moment.</p>
          ) : (
            vehicles.map((v, i) => (
              <div key={i} className="car-card">
                <div className="car-img">
                  <img src={v.image} alt={v.name} />
                </div>
                <div className="car-info">
                  <h3>{v.name}</h3>
                  <p>Price: ${v.price}</p>
                  <button className="btn-rent" onClick={() => bookCar(v.name)}>
                    Rent Now
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Home;