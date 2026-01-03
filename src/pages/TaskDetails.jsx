import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import "../styles/taskDetails.css";

export default function TaskDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/tasks/${id}`)
      .then(res => setTask(res.data))
      .catch(() => setTask(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!task) return <p>Task not found 😢</p>;

  const markDone = async () => {
    await api.patch(`/tasks/${id}`, { status: "Completed" });
    await api.post("/activities", {
      action: "update",
      description: `Completed "${task.title}"`,
      timestamp: new Date()
    });
    setTask({ ...task, status: "Completed" });
  };

  const deleteTask = async () => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;

    await api.delete(`/tasks/${id}`);
    await api.post("/activities", {
      action: "delete",
      description: `Deleted "${task.title}"`,
      timestamp: new Date()
    });

    navigate("/tasks");
  };

  return (
    <div className="task-details-card">
      <div className="task-details-header">
        <h2>{task.title}</h2>
        <span className={`status-badge ${task.status.toLowerCase()}`}>
          {task.status}
        </span>
      </div>

      <div className="task-details-body">
        <p>{task.description || "No description provided."}</p>

        <div className="task-details-actions">
          <button
            onClick={markDone}
            disabled={task.status === "Completed"}
            className="done-btn"
          >
            {task.status === "Completed" ? "✅ Completed" : "Mark Done"}
          </button>

          <button onClick={deleteTask} className="delete-btn">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
