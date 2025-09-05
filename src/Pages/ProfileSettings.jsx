import { useState } from "react";

export default function ProfileSettings() {
  const [user, setUser] = useState({
    name: "eman ayman",
    email: "eman@example.com",
    password: "********",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    alert("Profile saved!");
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white dark:bg-gray-200 rounded shadow">
      <h2 className="text-2xl font-bold mb-6">Profile Settings</h2>
      <form onSubmit={handleSave} className="space-y-4">
        <div className="flex flex-col">
          <label className="mb-1 font-medium">Name</label>
          <input
            type="text"
            name="name"
            value={user.name}
            onChange={handleChange}
            className="p-2 rounded border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-300"
          />
        </div>
        <div className="flex flex-col">
          <label className="mb-1 font-medium">Email</label>
          <input
            type="email"
            name="email"
            value={user.email}
            onChange={handleChange}
            className="p-2 rounded border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-300"
          />
        </div>
        <div className="flex flex-col">
          <label className="mb-1 font-medium">Password</label>
          <input
            type="password"
            name="password"
            value={user.password}
            onChange={handleChange}
            className="p-2 rounded border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-300"
          />
        </div>
        <button
          type="submit"
          className="bg-gray-800 dark:bg-black hover:bg-amber-900 text-white font-semibold px-4 py-2 rounded"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
}
