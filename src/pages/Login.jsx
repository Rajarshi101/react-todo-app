import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/login.css";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = e => {
    e.preventDefault();
    if (!username || password.length < 4) {
      setError("Invalid credentials");
      return;
    }
    login(username);
    navigate("/dashboard/tasks");
  };

  return (
    <form className="login" onSubmit={submit}>
      <input onChange={e => setUsername(e.target.value)} placeholder="Username" />
      <input type="password" onChange={e => setPassword(e.target.value)} placeholder="Password" />
      {error && <p>{error}</p>}
      <button>Login</button>
    </form>
  );
}
