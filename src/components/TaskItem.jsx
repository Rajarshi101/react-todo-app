import { Link } from "react-router-dom";
import "../styles/taskItem.css";

export default function TaskItem({ task }) {
  return (
    <div className="task-card">
      <div className="task-name">
        {task.title}
      </div>

      <div className={`task-status ${task.status.toLowerCase()}`}>
        {task.status}
      </div>

      <div className="task-action">
        <Link to={`/tasks/${task.id}`} className="view-btn">
          View
        </Link>
      </div>
    </div>
  );
}
