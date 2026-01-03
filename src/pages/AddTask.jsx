import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import "../styles/addTask.css";

export default function AddTask() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Title required");
      return;
    }

    const task = {
      title,
      description,
      status: "Pending",
      createdAt: new Date()
    };

    await api.post("/tasks", task);
    await api.post("/activities", {
      action: "add",
      description: `Added task "${title}"`,
      timestamp: new Date()
    });

    navigate("/tasks");
  };

  return (
    <form className="add-task" onSubmit={submit}>
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" />
      {error && <p>{error}</p>}
      <textarea value={description} onChange={e => setDescription(e.target.value) } placeholder="Description" />
      <button disabled={!title.trim()}>Add</button>
    </form>
  );
}
