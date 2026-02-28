import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Components (exact file name match required)
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import AITutor from "./components/AITutor";

// Pages (assuming filenames are exact as written)
import Dashboard from "./pages/Dashboard";
import Activity from "./pages/Activity";
import Settings from "./pages/Settings";
import Leaderboard from "./pages/Leaderboard";
import MyCourse from "./pages/MyCourse";
import Assignment from "./pages/Assignment";
import Attendance from "./pages/Attendance";

function App() {
  return (
    <Router>
      <div>
        <Navbar />
        <Sidebar />
        <div className="ml-64 pt-20 px-6">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" />} />
            <Route path="/activity" element={<Activity />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/mycourse" element={<MyCourse />} />
            <Route path="/assignment" element={<Assignment />} />
            <Route path="/attendance" element={<Attendance />} />
            <Route path="/aitutor" element={<AITutor />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;