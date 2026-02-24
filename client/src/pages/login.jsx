import React from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();
const handleSubmit = (e) => {
  e.preventDefault();

  localStorage.setItem("isLoggedIn", "true");

  navigate("/book");
};

  return (
    <div className="login-page">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Welcome Back</h2>
        <p>Please enter your details to sign in.</p>

        <div className="input-group">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" placeholder="hello@example.com" required />
        </div>

        <div className="input-group">
          <label htmlFor="password">Password</label>
          <input type="password" id="password" placeholder="••••••••" required />
        </div>

        <div className="form-options">
          <label className="remember-me">
            <input type="checkbox" /> Remember me
          </label>
          <a href="#" className="forgot-password">Forgot password?</a>
        </div>

        <button type="submit" className="login-button">Log In</button>

        <p className="signup-link">
          Don't have an account? <a href="#">Create one</a>
        </p>
      </form>
    </div>
  );
}

export default Login;