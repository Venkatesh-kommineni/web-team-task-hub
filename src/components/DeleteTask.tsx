import React, { useState } from "react";
import "./DeleteTask.css";



const DeleteTask: React.FC= ({
  isOpen,
  taskTitle,
  onConfirm,
  onCancel,
}) => {
  if (!isOpen) return null;

  return (
    <div className="dt-modal-overlay" onClick={onCancel}>
      <div className="dt-modal" onClick={(e) => e.stopPropagation()}>
        <div className="dt-modal-header">
          <h2 className="dt-modal-title">Delete Task</h2>
        </div>

        <div className="dt-modal-body">
          <p >
            Are you sure you want to delete the task?
          </p>
            <h6>{taskTitle}</h6>
          
        </div>

        <div >
          <button
            className="dt-btn-cancel"
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            className="dt-btn dt-btn-delete"
            onClick={onConfirm}
          >
          Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteTask;
