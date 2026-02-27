import React from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

function App() {
  return (
    <div>
      {/* Navbar */}
      <Navbar />

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="ml-64 pt-20 px-6">
        <h1 className="text-3xl font-bold">Welcome to Smart Classroom Hub</h1>
        <p className="mt-4 text-slate-700">Here you can see your dashboard and activities.</p>
      </div>
    </div>
  );
}

export default App;