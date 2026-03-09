
import React from "react";
import Header from "../components/Header";
import Footer from "../components/footer";
import "../style.css";

import LuxurySUV from "../assets/luxury suv.png";
import ExecutiveSedan from "../assets/executive.png";
import SportsCoupe from "../assets/coupe.png";


function Details() {
  const cars = [
    {
      name: "Luxury SUV",
      img: "/luxury suv.png",
      desc: "Spacious & powerful SUV perfect for city and off-road driving.",
      seats: 5,
      transmission: "Automatic",
      fuel: "Petrol",
      ac: "Yes",
    },
    {
      name: "Executive Sedan",
      img: "/executive.png",
      desc: "Comfortable sedan with advanced technology and smooth ride.",
      seats: 5,
      transmission: "Automatic",
      fuel: "Diesel",
      ac: "Yes",
    },
    {
      name: "Sports Coupe",
      img: "/coupe.png",
      desc: "Fast and stylish sports car for enthusiasts. Perfect for weekend drives.",
      seats: 2,
      transmission: "Manual",
      fuel: "Petrol",
      ac: "Yes",
    },
  ];

  return (
    <>
      <Header />

      <section className="details-hero">
        <h1>Our Fleet</h1>
        <p>Check out all the cars we have available for rent.</p>
      </section>

      <section className="details-section">
        <div className="details-container">
          {cars.map((car) => (
            <div key={car.name} className="car-card">
              <div className="car-image">
                <img src={car.img} alt={car.name} />
              </div>
              <div className="car-info">
                <h2>{car.name}</h2>
                <p>{car.desc}</p>
                <ul>
                  <li>Seats: {car.seats}</li>
                  <li>Transmission: {car.transmission}</li>
                  <li>Fuel: {car.fuel}</li>
                  <li>Air Conditioning: {car.ac}</li>
                </ul>
                <a href={`/book?car=${encodeURIComponent(car.name)}`} className="btn-rent">
                  Rent Now
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Details;