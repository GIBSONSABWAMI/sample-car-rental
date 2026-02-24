import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/footer";
import { useLocation, useNavigate } from "react-router-dom";
import "../style.css";

function Book() {
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);
  const selectedVehicle = params.get("car");

  const [showSuccess, setShowSuccess] = useState(false);

  
  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (!isLoggedIn) navigate("/login");
  }, [navigate]);

  
  useEffect(() => {
    if (selectedVehicle) {
      const select = document.getElementById("vehicle");
      if (select) select.value = selectedVehicle;
    }
  }, [selectedVehicle]);

  const handleBookingSubmit = (e) => {
    e.preventDefault();

    
    const booking = {
      vehicle: document.getElementById("vehicle").value,
      period: document.getElementById("rental-period").value,
      pickup: document.getElementById("pickup-date").value,
      dropoff: document.getElementById("dropoff-date").value,
    };
    const stored = JSON.parse(localStorage.getItem("fakeBookings")) || [];
    localStorage.setItem("fakeBookings", JSON.stringify([...stored, booking]));

  
    setShowSuccess(true);

  
    setTimeout(() => setShowSuccess(false), 3000);

    
    e.target.reset();
  };

  return (
    <>
      <Header />

      {showSuccess && (
        <div className="top-success-message">
          🎉 Booking Confirmed! You booked: <strong>{document.getElementById("vehicle")?.value || selectedVehicle}</strong>
        </div>
      )}

      <section className="booking-hero">
        <h1>Book Your Ride</h1>
        <p>Fill out the form below to reserve your preferred vehicle.</p>
      </section>

      <section className="booking-section">
        <div className="booking-container">
          <div className="booking-form">
            <h2>Reservation Form</h2>
            <form onSubmit={handleBookingSubmit}>
              <input type="text" placeholder="Full Name" required />
              <input type="email" placeholder="Email Address" required />
              <input type="tel" placeholder="Phone Number" required />

              <label htmlFor="vehicle">Select Vehicle</label>
              <select id="vehicle" required>
                <option value="">--Choose Vehicle--</option>
                <option value="Luxury SUV">Luxury SUV</option>
                <option value="Executive Sedan">Executive Sedan</option>
                <option value="Sports Coupe">Sports Coupe</option>
              </select>

              <label htmlFor="rental-period">Rental Period</label>
              <select id="rental-period" required>
                <option value="">--Choose Period--</option>
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
              </select>

              <label htmlFor="pickup-date">Pick-up Date</label>
              <input type="date" id="pickup-date" required />

              <label htmlFor="dropoff-date">Drop-off Date</label>
              <input type="date" id="dropoff-date" required />

              <textarea rows="5" placeholder="Additional Notes / Requests"></textarea>

              <button type="submit" className="btn-submit">Confirm Booking</button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Book;