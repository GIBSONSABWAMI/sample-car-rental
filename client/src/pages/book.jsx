import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/footer";
import { useLocation, useNavigate } from "react-router-dom";
import "../style.css";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const BookingSchema = Yup.object().shape({
  fullName: Yup.string()
    .min(3, "Full name must be at least 3 characters")
    .required("Full Name is required"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  phone: Yup.string()
    .required("Phone number is required"),
  vehicle: Yup.string()
    .required("Please select a vehicle"),
  rentalPeriod: Yup.string()
    .required("Please select rental period"),
  pickupDate: Yup.date()
    .required("Pick-up date is required"),
  dropoffDate: Yup.date()
    .min(Yup.ref("pickupDate"), "Drop-off must be after pick-up date")
    .required("Drop-off date is required"),
});

function Book() {
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);
  const selectedVehicle = params.get("car");

  const [showSuccess, setShowSuccess] = useState(false);
  const [bookedVehicle, setBookedVehicle] = useState("");

  
  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (!isLoggedIn) {
      navigate("/login", { state: { from: "/book" } });
    }
  }, [navigate]);

  return (
    <>
      <Header />

      {showSuccess && (
        <div className="top-success-message">
          🎉 Booking Confirmed! You booked: <strong>{bookedVehicle}</strong>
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

            <Formik
              initialValues={{
                fullName: "",
                email: "",
                phone: "",
                vehicle: selectedVehicle || "",
                rentalPeriod: "",
                pickupDate: "",
                dropoffDate: "",
                notes: "",
              }}
              validationSchema={BookingSchema}
              onSubmit={(values, { resetForm }) => {
                const stored =
                  JSON.parse(localStorage.getItem("fakeBookings")) || [];
                localStorage.setItem(
                  "fakeBookings",
                  JSON.stringify([...stored, values])
                );

                setBookedVehicle(values.vehicle);
                setShowSuccess(true);
                setTimeout(() => setShowSuccess(false), 3000);

                resetForm();
              }}
            >
              {({ isSubmitting }) => (
                <Form>
                  <Field name="fullName" placeholder="Full Name" />
                  <ErrorMessage name="fullName" component="div" className="error" />

                  <Field name="email" type="email" placeholder="Email Address" />
                  <ErrorMessage name="email" component="div" className="error" />

                  <Field name="phone" placeholder="Phone Number" />
                  <ErrorMessage name="phone" component="div" className="error" />

                  <label>Select Vehicle</label>
                  <Field as="select" name="vehicle">
                    <option value="">--Choose Vehicle--</option>
                    <option value="Luxury SUV">Luxury SUV</option>
                    <option value="Executive Sedan">Executive Sedan</option>
                    <option value="Sports Coupe">Sports Coupe</option>
                  </Field>
                  <ErrorMessage name="vehicle" component="div" className="error" />

                  <label>Rental Period</label>
                  <Field as="select" name="rentalPeriod">
                    <option value="">--Choose Period--</option>
                    <option value="daily">Daily</option>
                    <option value="weekly">Weekly</option>
                    <option value="monthly">Monthly</option>
                  </Field>
                  <ErrorMessage name="rentalPeriod" component="div" className="error" />

                  <label>Pick-up Date</label>
                  <Field type="date" name="pickupDate" />
                  <ErrorMessage name="pickupDate" component="div" className="error" />

                  <label>Drop-off Date</label>
                  <Field type="date" name="dropoffDate" />
                  <ErrorMessage name="dropoffDate" component="div" className="error" />

                  <Field
                    as="textarea"
                    name="notes"
                    placeholder="Additional Notes"
                  />

                  <button
                    type="submit"
                    className="btn-submit"
                    disabled={isSubmitting}
                  >
                    Confirm Booking
                  </button>
                </Form>
              )}
            </Formik>

          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Book;