import React, { useRef, useEffect, useState } from "react";
import "./ActionMenu.css";

interface ActionMenuProps {
  taskId: string;
  onEdit: (taskId: string) => void;
  onDelete: (taskId: string) => void;
}

const ActionMenu: React.FC<ActionMenuProps> = ({ taskId, onEdit, onDelete }) => {
  const [isOpen, setIsOpen] = useState(false);


  const handleDelete = () => {
    onDelete(taskId);
    setIsOpen(false);
  };

  return (
    <div className="am-container">
      <button
        className="am-trigger"
        onClick={() => setIsOpen(!isOpen)}
      >
        
        <span aria-hidden="true">⋮</span>
      </button>

      {isOpen && (
        <div className="am-menu" >
          <button
            onClick={handleDelete}
            role="menuitem"
          >
            <span>Delete task</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default ActionMenu;
