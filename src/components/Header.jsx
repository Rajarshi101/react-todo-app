import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import "../styles/header.css";

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className={`header ${theme}`}>
      <nav>
        <Link to="/tasks">Tasks</Link>
        <Link to="/add-task">Add Task</Link>
        <Link to="/activity">Activity</Link>
        <Link to="/dashboard/tasks">Dashboard</Link>
        <button onClick={toggleTheme}>
          {theme === "light" ? "🌙 Dark" : "☀️ Light"}
        </button>
      </nav>
    </header>
  );
}
