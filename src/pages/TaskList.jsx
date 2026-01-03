import { useEffect, useRef, useState } from "react";
import api from "../api/axios";
import TaskItem from "../components/TaskItem";
import "../styles/taskList.css";

export default function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const searchRef = useRef();

  useEffect(() => {
    api.get("/tasks")
      .then(res => {
        setTasks(res.data);
        setFiltered(res.data);
      })
      .catch(() => alert("Error loading tasks"))
      .finally(() => setLoading(false));
  }, []);

  const handleSearch = () => {
    const value = searchRef.current.value.toLowerCase();

    if (value.length < 2) {
      setFiltered(tasks);
      return;
    }

    setFiltered(
      tasks.filter(task =>
        task.title.toLowerCase().includes(value) ||
        (task.description || "").toLowerCase().includes(value)
      )
    );
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="task-list">
      <input
        ref={searchRef}
        onChange={handleSearch}
        placeholder="Search tasks"
      />

      {/* ✅ Show message WITHOUT hiding tasks */}
      {tasks.length > 0 && tasks.every(t => t.status === "Completed") && (
        <p className="all-done-message">🎉 All tasks completed!</p>
      )}

      {filtered.length === 0 && (
        <p>No tasks found 🔍</p>
      )}

      {filtered.map(task => (
        <TaskItem key={task.id} task={task} />
      ))}

      {tasks.length === 0 && (
        <p>No tasks available today.</p>
      )}
    </div>
  );
}
