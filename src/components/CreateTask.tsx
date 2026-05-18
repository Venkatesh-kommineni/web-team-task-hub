import { useState } from "react";
import "./CreateTask.css";


const PRIORITY_OPTIONS = ["Low", "Medium", "High"];
const STATUS_OPTIONS = ["Todo", "In Progress", "Done"];

const initialFormData = {
  title: "",
  description: "",
  priority: "Medium",
  status: "Todo",
};

const CreateTask = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState(initialFormData);

  const resetForm = () => {
    setFormData(initialFormData);
  };

  const handleInputChange = ( event ) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(formData);
    resetForm();
    onClose();
  };

  const handleCancel = () => {
    resetForm();
    onClose();
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div className="ct-modal-overlay" onClick={handleCancel}>
      <div className="ct-modal" onClick={(event) => event.stopPropagation()}>
        <h2 className="ct-modal-title">Create a task</h2>

        <form onSubmit={handleSubmit} >
          <label >
            Title
            <input
              name="title"
              type="text"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="Task name"
              className="ct-input"
              required
            />
          </label>

          <label>
            Description
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Task details"
              rows={4}
              className="ct-textarea"
              required
            />
          </label>

          <label>
            Priority
            <select
              id="priority"
              name="priority"
              value={formData.priority}
              onChange={handleInputChange}
              className="ct-select"
            >
              {PRIORITY_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label >
            Status
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleInputChange}
              className="ct-select"
            >
              {STATUS_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <div className="ct-form-actions">
            <button type="button" className="ct-btn" onClick={handleCancel}>
              Cancel
            </button>
            <button type="submit" className="ct-btn">
              Add task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateTask;
