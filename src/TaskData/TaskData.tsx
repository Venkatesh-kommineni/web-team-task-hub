import React, { useState, useMemo, useEffect } from "react";
import GridRows from "../Common/GridRows/GridRows";
import "./TaskData.css";
import GridHeader from "../Common/Header/Header";
import CreateTask from "../components/CreateTask";
import DeleteTask from "../components/DeleteTask";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch } from "../store/index";
import { fetchTasks, createTask, deleteTask } from "../features/taskSlice";

const COLUMNS = [
  { key: "id", label: "ID" },
  { key: "title", label: "Title" },
  { key: "description", label: "Description" },
  { key: "priority", label: "Priority" },
  { key: "status", label: "Status" },
];

function filterTasks(tasks, searchTerm, activeFilter) {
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

const TaskDetails: React.FC = ({ columns = COLUMNS, title = "Tasks" }) => {
  const [tasks, setTasks] = useState([]); 
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState({ field: "id", value: "" });
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch<AppDispatch>();
  const reduxTasks = useSelector((state) => state.tasks.items);

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  useEffect(() => {
    setTasks(reduxTasks ? reduxTasks : []);
  }, [reduxTasks]);

  const filteredRows = useMemo(
    () => filterTasks(tasks, searchTerm, activeFilter),
    [tasks, searchTerm, activeFilter]
  );

  const handleFilterApply = (filter: any) => setActiveFilter(filter);
  const handleSearchChange = (term: string) => setSearchTerm(term);

  const handleCreateTask = (formData: any) => {
    dispatch(createTask(formData));
    setIsCreateModalOpen(false);
  };

  const handleDeleteTask = (taskId: string) => {
    const task = tasks.find((t) => t.id === taskId);
    if (task) {
      setTaskToDelete(task);
      setIsDeleteModalOpen(true);
    }
  };

  const handleConfirmDelete = () => {
    if (taskToDelete) {
      dispatch(deleteTask(taskToDelete.id));
      setIsDeleteModalOpen(false);
      setTaskToDelete(null);
    }
  };

  const handleCancelDelete = () => {
    setIsDeleteModalOpen(false);
    setTaskToDelete(null);
  };

  if (isLoading) {
    return <div className="td-loading">Loading tasks...</div>;
  }

  return (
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

      <CreateTask
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreateTask}
      />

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
