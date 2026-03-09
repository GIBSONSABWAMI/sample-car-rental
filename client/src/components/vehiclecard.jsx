import React from "react";

export default function VehicleCard({ vehicle, onEdit, onDelete }) {
  return (
    <div className="vehicle-card">
      <img src={vehicle.image} alt={vehicle.name} className="vehicle-img" />
      <h3>{vehicle.name}</h3>
      <p>Price: ${vehicle.price}</p>
      <div className="vehicle-actions">
        <button className="edit-btn" onClick={onEdit}>Edit</button>
        <button className="delete-btn" onClick={onDelete}>Delete</button>
      </div>
    </div>
  );
}