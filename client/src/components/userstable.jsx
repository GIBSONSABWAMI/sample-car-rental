import React, { useState } from "react";
import Modal from "./modal";

export default function UsersTable({ users = [], setUsers }) {
  const [editIndex, setEditIndex] = useState(null);
  const [editForm, setEditForm] = useState({ fullName: "", email: "", role: "" });
  const [deleteIndex, setDeleteIndex] = useState(null);


  const openEditModal = (index) => {
    setEditIndex(index);
    setEditForm({
      fullName: users[index].fullName,
      email: users[index].email,
      role: users[index].role,
    });
  };

  const submitEditForm = () => {
    const updatedUsers = [...users];
    updatedUsers[editIndex] = { ...updatedUsers[editIndex], ...editForm };
    localStorage.setItem("fakeUsers", JSON.stringify(updatedUsers));
    setUsers(updatedUsers);
    setEditIndex(null);
  };

  
  const openDeleteModal = (index) => setDeleteIndex(index);


  const confirmDelete = () => {
    const updatedUsers = users.filter((_, i) => i !== deleteIndex);
    localStorage.setItem("fakeUsers", JSON.stringify(updatedUsers));
    setUsers(updatedUsers);
    setDeleteIndex(null);
  };

  return (
    <div className="users-section">
      <h1>Manage Users</h1>
      {users.length === 0 ? (
        <p>No users yet.</p>
      ) : (
        <table className="admin-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Full Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>{user.fullName}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>
                  <button className="edit-btn" onClick={() => openEditModal(i)}>Edit</button>
                  <button className="delete-btn" onClick={() => openDeleteModal(i)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {editIndex !== null && (
        <Modal title="Edit User" onConfirm={submitEditForm} onCancel={() => setEditIndex(null)} confirmText="Save">
          <input
            type="text"
            placeholder="Full Name"
            value={editForm.fullName}
            onChange={(e) => setEditForm({ ...editForm, fullName: e.target.value })}
          />
          <input
            type="email"
            placeholder="Email"
            value={editForm.email}
            onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
          />
          <input
            type="text"
            placeholder="Role"
            value={editForm.role}
            onChange={(e) => setEditForm({ ...editForm, role: e.target.value })}
          />
        </Modal>
      )}

      {deleteIndex !== null && (
        <Modal title="Confirm Deletion" onConfirm={confirmDelete} onCancel={() => setDeleteIndex(null)} confirmText="Delete">
          <p>Are you sure you want to delete this user?</p>
        </Modal>
      )}
    </div>
  );
}