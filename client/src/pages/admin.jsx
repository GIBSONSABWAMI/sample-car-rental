import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../style.css";

import { User, Car, Calendar, FileText } from "lucide-react";

import AdminHeader from "../components/Adminheader";
import AdminSidebar from "../components/Adminsidebar";
import StatsCard from "../components/statsCard";
import VehicleCard from "../components/vehiclecard";
import VehicleForm from "../components/VehicleForm";
import Modal from "../components/modal";
import UsersTable from "../components/userstable";
import Reports from "../components/reports";
import SystemSettings from "../components/SystemSettings";

import { useSelector, useDispatch } from "react-redux";

import { setUsers } from "../Redux/usersSlice";
import {
  setVehicles,
  addVehicle,
  editVehicle,
  deleteVehicle
} from "../Redux/vehiclesSlice";

import {
  setBookings,
  updateBookingStatus,
  deleteBooking
} from "../Redux/bookingsSlice";

export default function AdminDashboard() {

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [activeTab, setActiveTab] = useState("dashboard");
  const [addingVehicle, setAddingVehicle] = useState(false);
  const [vehicleForm, setVehicleForm] = useState({ name: "", price: "", imageFile: null });

  const [editModalIndex, setEditModalIndex] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", price: "" });

  const [deleteModalIndex, setDeleteModalIndex] = useState(null);
  const [deleteBookingIndex, setDeleteBookingIndex] = useState(null);

  const users = useSelector((state) => state.users.list);
  const vehicles = useSelector((state) => state.vehicles.list);
  const bookings = useSelector((state) => state.bookings.list);

  useEffect(() => {

    if (!localStorage.getItem("isAdmin")) navigate("/admin-login");

    const storedUsers = JSON.parse(localStorage.getItem("fakeUsers")) || [];
    dispatch(setUsers(storedUsers));

    const storedVehicles = JSON.parse(localStorage.getItem("fakeVehicles")) || [];
    dispatch(setVehicles(storedVehicles));

    const storedBookings = JSON.parse(localStorage.getItem("fakeBookings")) || [];

    dispatch(
      setBookings(
        storedBookings.map((b) => ({
          ...b,
          status: b.status || "Pending",
        }))
      )
    );

  }, [navigate, dispatch]);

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

      const newVehicle = {
        name: vehicleForm.name,
        price: vehicleForm.price,
        image: reader.result,
      };

      dispatch(addVehicle(newVehicle));

      cancelAddVehicle();
    };

    reader.readAsDataURL(vehicleForm.imageFile);
  };

  const openEditModal = (index) => {

    setEditModalIndex(index);

    setEditForm({
      name: vehicles[index].name,
      price: vehicles[index].price,
    });
  };

  const submitEditForm = () => {

    dispatch(
      editVehicle({
        index: editModalIndex,
        vehicle: {
          ...vehicles[editModalIndex],
          name: editForm.name,
          price: editForm.price,
        },
      })
    );

    setEditModalIndex(null);
  };

  const openDeleteModal = (index) => setDeleteModalIndex(index);

  const confirmDeleteVehicle = () => {

    dispatch(deleteVehicle(deleteModalIndex));

    setDeleteModalIndex(null);
  };

  const openDeleteBookingModal = (index) => setDeleteBookingIndex(index);

  const confirmDeleteBooking = () => {

    dispatch(deleteBooking(deleteBookingIndex));

    setDeleteBookingIndex(null);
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

                <StatsCard title="Total Vehicles" value={vehicles.length} icon={<Car size={24} />} />

                <StatsCard title="Total Bookings" value={bookings.length} icon={<Calendar size={24} />} />

                <StatsCard
                  title="Pending Bookings"
                  value={bookings.filter((b) => b.status === "Pending").length}
                  icon={<FileText size={24} />}
                />

                <StatsCard title="Total Users" value={users.length} icon={<User size={24} />} />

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
                <button onClick={() => setAddingVehicle(true)} className="add-btn">
                  Add Vehicle
                </button>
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
                  <VehicleCard
                    key={i}
                    vehicle={v}
                    onEdit={() => openEditModal(i)}
                    onDelete={() => openDeleteModal(i)}
                  />
                ))}
              </div>
            </>
          )}

          {activeTab === "bookings" && (
            <>
              <h1>Manage Bookings</h1>

              {bookings.length === 0 ? (
                <p>No bookings yet.</p>
              ) : (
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
                          <button
                            className="approve-btn"
                            onClick={() =>
                              dispatch(updateBookingStatus({ index: i, status: "Approved" }))
                            }
                          >
                            Approve
                          </button>

                          <button
                            className="cancel-btn"
                            onClick={() =>
                              dispatch(updateBookingStatus({ index: i, status: "Cancelled" }))
                            }
                          >
                            Cancel
                          </button>

                          <button
                            className="delete-btn"
                            onClick={() => openDeleteBookingModal(i)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </>
          )}

          {activeTab === "users" && <UsersTable />}
          {activeTab === "reports" && <Reports vehicles={vehicles} bookings={bookings} />}
          {activeTab === "system-settings" && <SystemSettings />}

        </main>
      </div>

      {editModalIndex !== null && (
        <Modal
          title="Edit Vehicle"
          onConfirm={submitEditForm}
          onCancel={() => setEditModalIndex(null)}
          confirmText="Save"
        >
          <input
            type="text"
            value={editForm.name}
            onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
          />

          <input
            type="number"
            value={editForm.price}
            onChange={(e) => setEditForm({ ...editForm, price: e.target.value })}
          />
        </Modal>
      )}

      {deleteModalIndex !== null && (
        <Modal
          title="Confirm Deletion"
          onConfirm={confirmDeleteVehicle}
          onCancel={() => setDeleteModalIndex(null)}
          confirmText="Delete"
        >
          <p>Are you sure you want to delete this vehicle?</p>
        </Modal>
      )}

      {deleteBookingIndex !== null && (
        <Modal
          title="Confirm Deletion"
          onConfirm={confirmDeleteBooking}
          onCancel={() => setDeleteBookingIndex(null)}
          confirmText="Delete"
        >
          <p>Are you sure you want to delete this booking?</p>
        </Modal>
      )}

    </div>
  );
}