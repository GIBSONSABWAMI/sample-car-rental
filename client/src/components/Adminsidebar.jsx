import React from "react";

export default function AdminSidebar({ activeTab, setActiveTab }) {
  return (
    <aside className="admin-sidebar">
      <button
        className={activeTab === "dashboard" ? "active" : ""}
        onClick={() => setActiveTab("dashboard")}
      >
        Dashboard
      </button>

      <button
        className={activeTab === "vehicles" ? "active" : ""}
        onClick={() => setActiveTab("vehicles")}
      >
        Vehicles
      </button>

      <button
        className={activeTab === "bookings" ? "active" : ""}
        onClick={() => setActiveTab("bookings")}
      >
        Bookings
      </button>

      <button
        className={activeTab === "users" ? "active" : ""}
        onClick={() => setActiveTab("users")}
      >
        Users
      </button>

      <button
        className={activeTab === "reports" ? "active" : ""}
        onClick={() => setActiveTab("reports")}
      >
        Reports
      </button>

      
    </aside>
  );
}