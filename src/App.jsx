import { BrowserRouter, Routes, Route } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";

import Header from "./components/Header";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

import TaskList from "./pages/TaskList";
import AddTask from "./pages/AddTask";
import TaskDetails from "./pages/TaskDetails";
import Login from "./pages/Login";
import DashboardLayout from "./pages/DashboardLayout";
import DashboardTasks from "./pages/DashboardTasks";
import UserProfile from "./pages/UserProfile";
import ActivityHistory from "./pages/ActivityHistory";

import "./App.css";
import "./styles/theme.css";

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <div className="app-container">
            <Header />

            <main className="main-content">
              <Routes>
                <Route path="/" element={<TaskList />} />
                <Route path="/tasks" element={<TaskList />} />
                <Route path="/tasks/:id" element={<TaskDetails />} />
                <Route path="/add-task" element={<AddTask />} />
                <Route path="/activity" element={<ActivityHistory />} />
                <Route path="/login" element={<Login />} />

                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute>
                      <DashboardLayout />
                    </ProtectedRoute>
                  }
                >
                  <Route path="tasks" element={<DashboardTasks />} />
                  <Route path="profile" element={<UserProfile />} />
                </Route>
              </Routes>
            </main>

            <Footer />
          </div>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
