import React from "react";

export default function Modal({ title, children, onConfirm, onCancel, confirmText = "Confirm" }) {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>{title}</h2>
        {children}
        <div className="modal-actions">
          {onConfirm && <button className="confirm-btn" onClick={onConfirm}>{confirmText}</button>}
          <button className="cancel-btn" onClick={onCancel}>Cancel</button>
        </div>
      </div>
    </div>
  );
}