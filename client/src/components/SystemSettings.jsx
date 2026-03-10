import React, { useState, useEffect } from "react";
import { Save, RefreshCw, Settings, Lock, Sun, Moon } from "lucide-react";
import "../style.css";

export default function SystemSettings() {
  const [siteName, setSiteName] = useState("");
  const [adminUsername, setAdminUsername] = useState("");
  const [adminEmail, setAdminEmail] = useState("");
  const [theme, setTheme] = useState("light");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [allowRegistration, setAllowRegistration] = useState(true);
  const [adminPassword, setAdminPassword] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const settings = JSON.parse(localStorage.getItem("systemSettings")) || {};
    setSiteName(settings.siteName || "Car Rental System");
    setAdminUsername(settings.adminUsername || "Admin");
    setAdminEmail(settings.adminEmail || "admin@example.com");
    setTheme(settings.theme || "light");
    setSidebarCollapsed(settings.sidebarCollapsed || false);
    setAllowRegistration(settings.allowRegistration !== false);
  }, []);

  const saveSettings = () => {
    localStorage.setItem(
      "systemSettings",
      JSON.stringify({
        siteName,
        adminUsername,
        adminEmail,
        theme,
        sidebarCollapsed,
        allowRegistration,
      })
    );
    if (adminPassword) localStorage.setItem("adminPassword", adminPassword);
    setMessage("Settings saved successfully!");
    setTimeout(() => setMessage(""), 3000);
  };

  const resetData = (type) => {
    if (type === "users") localStorage.removeItem("fakeUsers");
    if (type === "vehicles") localStorage.removeItem("fakeVehicles");
    if (type === "bookings") localStorage.removeItem("fakeBookings");
    setMessage(`${type.charAt(0).toUpperCase() + type.slice(1)} data cleared!`);
    setTimeout(() => setMessage(""), 3000);
  };

  const resetSystem = () => {
    localStorage.clear();
    setMessage("System reset successfully!");
    setTimeout(() => setMessage(""), 3000);
  };

  return (
    <div className="system-settings">
      <h1>
        <Settings size={24} /> System Settings
      </h1>
      {message && <div className="settings-message">{message}</div>}

      <div className="settings-card">
        <h2>General</h2>
        <div className="settings-section">
          <label>Site Name:</label>
          <input
            type="text"
            value={siteName}
            onChange={(e) => setSiteName(e.target.value)}
          />
        </div>
        <div className="settings-section">
          <label>Admin Username:</label>
          <input
            type="text"
            value={adminUsername}
            onChange={(e) => setAdminUsername(e.target.value)}
          />
        </div>
        <div className="settings-section">
          <label>Admin Email:</label>
          <input
            type="email"
            value={adminEmail}
            onChange={(e) => setAdminEmail(e.target.value)}
          />
        </div>
      </div>

      <div className="settings-card">
        <h2>Theme & Layout</h2>
        <div className="settings-section">
          <label>Theme:</label>
          <select value={theme} onChange={(e) => setTheme(e.target.value)}>
            <option value="light">
              <Sun size={16} /> Light
            </option>
            <option value="dark">
              <Moon size={16} /> Dark
            </option>
          </select>
        </div>
        <div className="settings-section">
          <label>
            <input
              type="checkbox"
              checked={sidebarCollapsed}
              onChange={(e) => setSidebarCollapsed(e.target.checked)}
            />
            Collapse Sidebar
          </label>
        </div>
      </div>

      <div className="settings-card">
        <h2>Security & Access</h2>
        <div className="settings-section">
          <label>Change Admin Password:</label>
          <input
            type="password"
            placeholder="Enter new password"
            value={adminPassword}
            onChange={(e) => setAdminPassword(e.target.value)}
          />
        </div>
        <div className="settings-section">
          <label>
            <input
              type="checkbox"
              checked={allowRegistration}
              onChange={(e) => setAllowRegistration(e.target.checked)}
            />
            Allow User Registration
          </label>
        </div>
      </div>

      <div className="settings-card">
        <h2>System Maintenance</h2>
        <div className="settings-actions">
          <button className="save-btn" onClick={saveSettings}>
            <Save size={16} /> Save Settings
          </button>
          <button className="reset-btn" onClick={() => resetData("users")}>
            <RefreshCw size={16} /> Clear Users
          </button>
          <button className="reset-btn" onClick={() => resetData("vehicles")}>
            <RefreshCw size={16} /> Clear Vehicles
          </button>
          <button className="reset-btn" onClick={() => resetData("bookings")}>
            <RefreshCw size={16} /> Clear Bookings
          </button>
          <button className="reset-btn" onClick={resetSystem}>
            <RefreshCw size={16} /> Reset System
          </button>
        </div>
      </div>
    </div>
  );
}