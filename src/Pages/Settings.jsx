import React, { useState } from "react";
import { FaUserCog, FaBell } from "react-icons/fa";

const Settings = () => {
  const [username, setUsername] = useState("John Doe");
  const [email, setEmail] = useState("john@example.com");
  const [notifications, setNotifications] = useState(true);

  const handleSave = (e) => {
    e.preventDefault();
    alert("Settings saved successfully!");
  };

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      {/* Page Header */}
      <h1 className="text-3xl font-bold mb-6 flex items-center gap-3">
        <FaUserCog className="text-teal-500" /> Settings
      </h1>

      {/* Settings Form */}
      <form
        className="bg-white shadow-lg rounded-2xl p-6 max-w-xl mx-auto"
        onSubmit={handleSave}
      >
        {/* User Info Card */}
        <div className="mb-8 p-4 rounded-xl bg-gradient-to-r from-teal-50 to-cyan-50 shadow-inner">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <FaUserCog className="text-teal-400" /> User Profile
          </h2>

          <label className="block mb-2 font-medium text-gray-700">Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 mb-4 transition"
          />

          <label className="block mb-2 font-medium text-gray-700">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 transition"
          />
        </div>

        {/* Notifications Card */}
        <div className="mb-8 p-4 rounded-xl bg-gradient-to-r from-yellow-50 to-orange-50 shadow-inner">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <FaBell className="text-yellow-400" /> Notifications
          </h2>

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={notifications}
              onChange={() => setNotifications(!notifications)}
              className="h-5 w-5 accent-yellow-400 transition"
            />
            <span className="font-medium text-gray-700">Enable Email Notifications</span>
          </label>
        </div>

        {/* Save Button */}
        <button
          type="submit"
          className="w-full py-3 bg-gradient-to-r from-teal-500 to-cyan-600 text-white rounded-xl font-semibold shadow hover:from-teal-600 hover:to-cyan-700 transition transform hover:-translate-y-0.5"
        >
          Save Settings
        </button>
      </form>

      {/* Optional Footer Tip */}
      <p className="mt-6 text-center text-gray-500 text-sm">
        Adjust your profile and notifications to stay updated and get personalized recommendations.
      </p>
    </div>
  );
};

export default Settings;