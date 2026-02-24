import React from "react";
import Header from "../components/Header";
import Footer from "../components/footer";
import "../style.css";

import CEO from "../assets/ceo.jpeg";

function AboutUs() {
  return (
    <>
      <Header />

      <section className="about-hero">
        <div className="container">
          <h1>Our Story</h1>
          <p>Building the future of digital experiences since 2026.</p>
        </div>
      </section>

      <section className="mission-section">
        <div className="container">
          <div className="mission-grid">
            <div className="text-content">
              <h2>Driven by Purpose</h2>
              <p>
                Welcome to our car rental management system, a smart and reliable
                platform designed to simplify vehicle booking and rental management.
              </p>
              <p>
                Our goal is simple: to offer a user-friendly solution that improves
                customer experience while enhancing operational control.
              </p>
            </div>

            <div className="stats">
              <div className="stat-card">
                <h3>10M+</h3>
                <p>Users</p>
              </div>
              <div className="stat-card">
                <h3>50+</h3>
                <p>Countries</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="team-section">
        <div className="container">
          <h2 className="center-text">Team Management</h2>

          <div className="team-grid">
            <div className="team-member">
              <img src={CEO} alt="Gibson Sabwami" className="member-photo" />
              <h4>GIBSON SABWAMI</h4>
              <p>Founder & CEO</p>
            </div>

            <div className="team-member">
              <img src={CEO} alt="Gibbs" className="member-photo" />
              <h4>GIBBS</h4>
              <p>Design Manager</p>
            </div>

            <div className="team-member">
              <img src={CEO} alt="Tairus Gibson" className="member-photo" />
              <h4>TAIRUS GIBSON</h4>
              <p>Administrator</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default AboutUs;