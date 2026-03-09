import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = new URLSearchParams(location.search).get("redirect") || "/book";

  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

  
    localStorage.setItem("isLoggedIn", "true");

  
    const existingUsers = JSON.parse(localStorage.getItem("fakeUsers")) || [];
    const userExists = existingUsers.some((u) => u.email === email);
    if (!userExists) {
      existingUsers.push({ fullName, email, role: "User" });
      localStorage.setItem("fakeUsers", JSON.stringify(existingUsers));
    }

    navigate(redirectTo);
  };

  return (
    <div className="login-page">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Welcome Back</h2>
        <p>Please enter your details to sign in.</p>

        <div className="input-group">
          <label htmlFor="fullName">Full Name</label>
          <input
            type="text"
            id="fullName"
            placeholder="John Doe"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
        </div>

        <div className="input-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            placeholder="hello@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="input-group">
          <label htmlFor="password">Password</label>
          <input type="password" id="password" placeholder="••••••••" required />
        </div>

        <button type="submit" className="login-button">Log In</button>
      </form>
    </div>
  );
}

export default Login;