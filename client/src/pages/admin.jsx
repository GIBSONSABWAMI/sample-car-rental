import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import "../style.css";

import AdminHeader from "../components/Adminheader";
import AdminSidebar from "../components/Adminsidebar";
import StatsCard from "../components/statsCard";
import VehicleCard from "../components/vehiclecard";
import VehicleForm from "../components/VehicleForm";
import Modal from "../components/modal";
import UsersTable from "../components/userstable";
import Reports from "../components/reports";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [activeTab, setActiveTab] = useState("dashboard");
  const [addingVehicle, setAddingVehicle] = useState(false);
  const [vehicleForm, setVehicleForm] = useState({ name: "", price: "", imageFile: null });

  const [editModalIndex, setEditModalIndex] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", price: "" });

  const [deleteModalIndex, setDeleteModalIndex] = useState(null);
  const [deleteBookingIndex, setDeleteBookingIndex] = useState(null);

  const [users, setUsers] = useState([]);

  useEffect(() => {
    if (!localStorage.getItem("isAdmin")) navigate("/admin-login");
    const storedUsers = JSON.parse(localStorage.getItem("fakeUsers")) || [];
    setUsers(storedUsers);
  }, [navigate]);

  const { data: vehicles = [] } = useQuery({
    queryKey: ["vehicles"],
    queryFn: async () => JSON.parse(localStorage.getItem("fakeVehicles")) || [],
  });

  const { data: bookings = [] } = useQuery({
    queryKey: ["bookings"],
    queryFn: async () => {
      const stored = JSON.parse(localStorage.getItem("fakeBookings")) || [];
      return stored.map((b) => ({ ...b, status: b.status || "Pending" }));
    },
  });

  const handleLogout = () => {
    localStorage.removeItem("isAdmin");
    navigate("/admin-login");
  };

  const cancelAddVehicle = () => {
    setAddingVehicle(false);
    setVehicleForm({ name: "", price: "", imageFile: null });
    const fileInput = document.getElementById("vehicle-image-input");
    if (fileInput) fileInput.value = "";
  };

  const submitVehicleForm = (e) => {
    e.preventDefault();
    if (!vehicleForm.name || !vehicleForm.price || !vehicleForm.imageFile) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      const newVehicle = { name: vehicleForm.name, price: vehicleForm.price, image: reader.result };
      localStorage.setItem("fakeVehicles", JSON.stringify([...vehicles, newVehicle]));
      queryClient.invalidateQueries(["vehicles"]);
      cancelAddVehicle();
    };
    reader.readAsDataURL(vehicleForm.imageFile);
  };

  const openEditModal = (index) => {
    setEditModalIndex(index);
    setEditForm({ name: vehicles[index].name, price: vehicles[index].price });
  };
  const submitEditForm = () => {
    const updated = [...vehicles];
    updated[editModalIndex] = { ...updated[editModalIndex], name: editForm.name, price: editForm.price };
    localStorage.setItem("fakeVehicles", JSON.stringify(updated));
    queryClient.invalidateQueries(["vehicles"]);
    setEditModalIndex(null);
  };
  const openDeleteModal = (index) => setDeleteModalIndex(index);
  const confirmDeleteVehicle = () => {
    localStorage.setItem("fakeVehicles", JSON.stringify(vehicles.filter((_, i) => i !== deleteModalIndex)));
    queryClient.invalidateQueries(["vehicles"]);
    setDeleteModalIndex(null);
  };

  const openDeleteBookingModal = (index) => setDeleteBookingIndex(index);
  const confirmDeleteBooking = () => {
    localStorage.setItem("fakeBookings", JSON.stringify(bookings.filter((_, i) => i !== deleteBookingIndex)));
    queryClient.invalidateQueries(["bookings"]);
    setDeleteBookingIndex(null);
  };
  const updateBookingStatus = (index, status) => {
    const updated = [...bookings];
    updated[index].status = status;
    localStorage.setItem("fakeBookings", JSON.stringify(updated));
    queryClient.setQueryData(["bookings"], updated);
  };

  return (
    <div className="admin-dashboard">
      <AdminHeader onLogout={handleLogout} />
      <div className="admin-main">
        <AdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        <main className="admin-content">
          {activeTab === "dashboard" && (
            <>
              <div className="stats-cards">
                <StatsCard title="Total Vehicles" value={vehicles.length} />
                <StatsCard title="Total Bookings" value={bookings.length} />
                <StatsCard title="Pending Bookings" value={bookings.filter(b => b.status === "Pending").length} />
                <StatsCard title="Total Users" value={users.length} />
              </div>

              <div className="recent-activity">
                <h2>Recent Activity</h2>
                {bookings.length === 0 ? (
                  <p>No recent activity.</p>
                ) : (
                  <ul>
                    {bookings
                      .slice(-4) 
                      .reverse() 
                      .map((b, i) => (
                        <li key={i}>
                          <strong>{b.fullName}</strong> booked <em>{b.vehicle}</em> ({b.status})
                        </li>
                      ))}
                  </ul>
                )}
              </div>
            </>
          )}

          {activeTab === "vehicles" && (
            <>
              <div className="tab-header">
                <h1>Manage Vehicles</h1>
                <button onClick={() => setAddingVehicle(true)} className="add-btn">Add Vehicle</button>
              </div>

              <VehicleForm
                addingVehicle={addingVehicle}
                vehicleForm={vehicleForm}
                setVehicleForm={setVehicleForm}
                onSubmit={submitVehicleForm}
                onCancel={cancelAddVehicle}
              />

              <div className="vehicles-cards">
                {vehicles.map((v, i) => (
                  <VehicleCard key={i} vehicle={v} onEdit={() => openEditModal(i)} onDelete={() => openDeleteModal(i)} />
                ))}
              </div>
            </>
          )}

          {activeTab === "bookings" && (
            <>
              <h1>Manage Bookings</h1>
              {bookings.length === 0 ? <p>No bookings yet.</p> : (
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Vehicle</th>
                      <th>Full Name</th>
                      <th>Email</th>
                      <th>Rental Period</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((b, i) => (
                      <tr key={i}>
                        <td>{i + 1}</td>
                        <td>{b.vehicle}</td>
                        <td>{b.fullName}</td>
                        <td>{b.email}</td>
                        <td>{b.rentalPeriod}</td>
                        <td>{b.status}</td>
                        <td>
                          <button className="approve-btn" onClick={() => updateBookingStatus(i, "Approved")}>Approve</button>
                          <button className="cancel-btn" onClick={() => updateBookingStatus(i, "Cancelled")}>Cancel</button>
                          <button className="delete-btn" onClick={() => openDeleteBookingModal(i)}>Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </>
          )}

          {activeTab === "users" && <UsersTable users={users} />}
          {activeTab === "reports" && <Reports vehicles={vehicles} bookings={bookings}/>}
        </main>
      </div>

      {editModalIndex !== null && (
        <Modal title="Edit Vehicle" onConfirm={submitEditForm} onCancel={() => setEditModalIndex(null)} confirmText="Save">
          <input type="text" value={editForm.name} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} />
          <input type="number" value={editForm.price} onChange={(e) => setEditForm({ ...editForm, price: e.target.value })} />
        </Modal>
      )}

      {deleteModalIndex !== null && (
        <Modal title="Confirm Deletion" onConfirm={confirmDeleteVehicle} onCancel={() => setDeleteModalIndex(null)} confirmText="Delete">
          <p>Are you sure you want to delete this vehicle?</p>
        </Modal>
      )}

      {deleteBookingIndex !== null && (
        <Modal title="Confirm Deletion" onConfirm={confirmDeleteBooking} onCancel={() => setDeleteBookingIndex(null)} confirmText="Delete">
          <p>Are you sure you want to delete this booking?</p>
        </Modal>
      )}
    </div>
  );
}