import React, { useState, useMemo, useEffect } from "react";
import GridRows from "../Common/GridRows/GridRows";
import "./TaskData.css";
import GridHeader from "../Common/Header/Header";
import CreateTask from "../components/CreateTask";
import DeleteTask from "../components/DeleteTask";
import { getTasksFromMockAPI, addTaskToMockAPI, deleteTaskFromMockAPI } from "../services/mockData";

const COLUMNS = [
  { key: "id", label: "ID" },
  { key: "title", label: "Title" },
  { key: "description", label: "Description" },
  { key: "priority", label: "Priority" },
  { key: "status", label: "Status" },
];

function filterTasks( tasks, searchTerm, activeFilter ) {
  const searchValue = searchTerm.trim().toLowerCase();
  const filterValue = activeFilter.value.trim().toLowerCase();
  const filterField = activeFilter.field;

  return tasks.filter((task) => {
    const titleMatches = !searchValue || task.title.toLowerCase().includes(searchValue);

    if (!filterField || !filterValue) {
      return titleMatches;
    }

    const fieldValue = String(task[filterField] ?? "").toLowerCase();
    const filterMatches = fieldValue.includes(filterValue);
    return titleMatches && filterMatches;
  });
}

const TaskDetails: React.FC = ({
  columns = COLUMNS,
  title = "Tasks",
}) => {
  const [tasks, setTasks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState({ field: "id", value: "" });
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchTasks = async () => {
      setIsLoading(true);
      try {
        const data = await getTasksFromMockAPI();
        debugger;
        setTasks(data);
         setIsLoading(false);
      } catch (error) {
        return error;
      }
    };

    fetchTasks();
  }, []);

  const filteredRows = useMemo(() =>
     filterTasks(tasks, searchTerm, activeFilter),
    [tasks, searchTerm, activeFilter],
  );

  const handleFilterApply = (filter) => {
    setActiveFilter(filter);
  };

  const handleSearchChange = (term) => {
    setSearchTerm(term);
  };

  const handleCreateTask = async (formData) => {
    try {
      const newTask = await addTaskToMockAPI({
        title: formData.title,
        description: formData.description,
        priority: formData.priority,
        status: formData.status,
      });

      setTasks((currentTasks) => [...currentTasks, newTask]);
      setIsCreateModalOpen(false);
    } catch (error) {
      return error;
    }
  };

  const handleDeleteTask = (taskId: string) => {
    const task = tasks.find((t) => t.id === taskId);
    if (task) {
      setTaskToDelete(task);
      setIsDeleteModalOpen(true);
    }
  };

  const handleConfirmDelete = async () => {
    if (!taskToDelete) {
      return;
    }
    try {
      await deleteTaskFromMockAPI(taskToDelete.id);
      setTasks((currentTasks) => currentTasks.filter((t) => t.id !== taskToDelete.id));
      setIsDeleteModalOpen(false);
      setTaskToDelete(null);
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  const handleCancelDelete = () => {
    setIsDeleteModalOpen(false);
    setTaskToDelete(null);
  };

  if (isLoading) {
    return (
      <div>
        <div>
          <div className="td-loading">Loading tasks...</div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div>
        <GridHeader
          title={title}
          columns={columns}
          activeFilter={activeFilter}
          onFilterApply={handleFilterApply}
          onSearchChange={handleSearchChange}
          searchTerm={searchTerm}
          totalItems={filteredRows.length}
          onCreateClick={() => setIsCreateModalOpen(true)}
        />

        <GridRows columns={columns} rows={filteredRows} onRowDelete={handleDeleteTask} />
        
      </div>

      <CreateTask isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onSubmit={handleCreateTask} />

      <DeleteTask
        isOpen={isDeleteModalOpen}
        taskTitle={taskToDelete?.title}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </div>
  );
};

export default TaskDetails;
