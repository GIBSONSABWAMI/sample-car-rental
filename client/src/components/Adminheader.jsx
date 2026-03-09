import React from "react";

export default function AdminHeader({ onLogout }) {
  return (
    <header className="admin-header">
      <div className="brand">
        <img src="/logo.png" alt="logo" className="logo" />
        <h2>Car Rental</h2>
      </div>
      <button className="logout-btn" onClick={onLogout}>
        Logout
      </button>
    </header>
  );
}