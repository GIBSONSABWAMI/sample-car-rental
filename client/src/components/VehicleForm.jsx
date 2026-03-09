import React from "react";

export default function VehicleForm({ addingVehicle, vehicleForm, setVehicleForm, onSubmit, onCancel }) {
  if (!addingVehicle) return null;

  return (
    <form className="vehicle-form" onSubmit={onSubmit}>
      <input
        type="text"
        placeholder="Vehicle Name"
        value={vehicleForm.name}
        onChange={(e) => setVehicleForm({ ...vehicleForm, name: e.target.value })}
        required
      />
      <input
        type="number"
        placeholder="Vehicle Price"
        value={vehicleForm.price}
        onChange={(e) => setVehicleForm({ ...vehicleForm, price: e.target.value })}
        required
      />
      <input
        type="file"
        accept="image/*"
        id="vehicle-image-input"
        onChange={(e) => setVehicleForm({ ...vehicleForm, imageFile: e.target.files[0] })}
        required
      />
      <div className="form-buttons">
        <button type="submit" className="submit-btn">Add Vehicle</button>
        <button type="button" className="cancel-btn" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}