import React, { useState } from "react";
import "../style.css";

function VehicleUpload({ onAddVehicle }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !price || !image) return alert("All fields are required");

    
    const newVehicle = {
      name,
      price,
      image: preview, 
    };

    onAddVehicle(newVehicle);

    
    setName("");
    setPrice("");
    setImage(null);
    setPreview(null);
  };

  return (
    <div className="vehicle-upload">
      <h3>Add New Vehicle</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Vehicle Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Vehicle Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <input type="file" accept="image/*" onChange={handleImageChange} />
        {preview && <img src={preview} alt="Preview" className="preview-img" />}
        <button type="submit">Add Vehicle</button>
      </form>
    </div>
  );
}

export default VehicleUpload;