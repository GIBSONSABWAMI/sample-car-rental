import React from "react";
import { Home, Car, Calendar, User, FileText, Settings } from "lucide-react"; 

export default function AdminSidebar({ activeTab, setActiveTab }) {
  return (
    <aside className="admin-sidebar">
      <button
        className={activeTab === "dashboard" ? "active" : ""}
        onClick={() => setActiveTab("dashboard")}
      >
        <Home size={20} /> Dashboard
      </button>

      <button
        className={activeTab === "vehicles" ? "active" : ""}
        onClick={() => setActiveTab("vehicles")}
      >
        <Car size={20} /> Vehicles
      </button>

      <button
        className={activeTab === "bookings" ? "active" : ""}
        onClick={() => setActiveTab("bookings")}
      >
        <Calendar size={20} /> Bookings
      </button>

      <button
        className={activeTab === "users" ? "active" : ""}
        onClick={() => setActiveTab("users")}
      >
        <User size={20} /> Users
      </button>

      <button
        className={activeTab === "reports" ? "active" : ""}
        onClick={() => setActiveTab("reports")}
      >
        <FileText size={20} /> Reports
      </button>

      <button
        className={activeTab === "system-settings" ? "active" : ""}
        onClick={() => setActiveTab("system-settings")}
      >
        <Settings size={20} /> System Settings
      </button>
    </aside>
  );
}