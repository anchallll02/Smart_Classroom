import React, { useState } from "react";

const Settings = () => {
  const [username, setUsername] = useState("John Doe");
  const [email, setEmail] = useState("john@example.com");
  const [notifications, setNotifications] = useState(true);

  const handleSave = (e) => {
    e.preventDefault();
    alert("Settings saved successfully!");
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Settings</h1>

      <form className="bg-white shadow-md rounded-lg p-6 max-w-xl" onSubmit={handleSave}>
        {/* User Info */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-4">User Profile</h2>
          <label className="block mb-2 font-medium">Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 mb-4"
          />
          <label className="block mb-2 font-medium">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>

        {/* Notifications */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-4">Notifications</h2>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={notifications}
              onChange={() => setNotifications(!notifications)}
              className="h-5 w-5 accent-teal-500"
            />
            <span>Enable Email Notifications</span>
          </label>
        </div>

        {/* Save Button */}
        <button
          type="submit"
          className="px-6 py-2 bg-teal-500 text-white rounded-md hover:bg-teal-600 transition"
        >
          Save Settings
        </button>
      </form>
    </div>
  );
};

export default Settings;