import React from "react";
import Header from "../components/Header";
import Footer from "../components/footer";

const Contact = () => {

 const handleSubmit = (e) => {
  e.preventDefault();
  alert("Message Sent Successfully!✅");
};


  return (
    <>
      <Header />

      <section className="contact-hero">
        <h1>Contact Us</h1>
        <p>
          We are always ready to assist you with your rental needs in Nairobi
          and beyond.
        </p>
      </section>

      <section className="faq-section">
        <div className="faq-container">
          <h2>Frequently Asked Questions</h2>

          <div className="faq-item">
            <h3>What documents do I need to rent a car?</h3>
            <p>
              You need a valid drivers license, national ID or passport, and a
              refundable security deposit.
            </p>
          </div>

          <div className="faq-item">
            <h3>Can I extend my rental period?</h3>
            <p>
              Yes. Contact us before your rental expires and we will extend your
              booking based on availability.
            </p>
          </div>

          <div className="faq-item">
            <h3>Do you offer airport pickup services?</h3>
            <p>
              Yes, we provide pickup and drop-off services at major locations
              within Nairobi.
            </p>
          </div>

          <div className="faq-item">
            <h3>Are your vehicles insured?</h3>
            <p>
              All our vehicles are fully insured to ensure your safety and peace
              of mind.
            </p>
          </div>
        </div>
      </section>

      <section className="contact-section">
        <div className="contact-container">

          <div className="contact-info">
            <h2>Get In Touch</h2>
            <p><strong>Email:</strong> gibsontairus1099@gmail.com</p>
            <p><strong>Phone:</strong> +254 798 255 335</p>
            <p><strong>Location:</strong> Nairobi, Kenya</p>
          </div>

          <div className="contact-form">
            <h2>Send Us a Message</h2>
            <form onSubmit={handleSubmit}>
              <input type="text" placeholder="Full Name" required />
              <input type="email" placeholder="Email Address" required />
              <input type="tel" placeholder="Phone Number" />
              <textarea rows="5" placeholder="Your Message" required></textarea>
              <button type="submit" className="btn-submit">
                Send Message
              </button>
            </form>
          </div>

        </div>
      </section>

      <section className="contact-section">
        <div className="contact-container">
          <div className="contact-form">
            <h2>Write a Complaint</h2>
            <form onSubmit={handleSubmit}>
              <input type="text" placeholder="Full Name" required />
              <input type="email" placeholder="Email Address" required />
              <input type="tel" placeholder="Phone Number" />
              <textarea rows="5" placeholder="Your Complaint" required></textarea>
              <button type="submit" className="btn-submit">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Contact;