import { NavLink, Outlet } from "react-router-dom";
import "../styles/dashboard.css";

export default function DashboardLayout() {
  return (
    <div className="dashboard">
      <aside>
        <NavLink to="tasks">Tasks</NavLink>
        <NavLink to="profile">Profile</NavLink>
      </aside>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
