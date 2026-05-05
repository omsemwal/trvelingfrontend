import { useEffect, useState } from "react";

export default function Home() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("user"));

    if (!data) {
      window.location.href = "/";
    } else {
      setUser(data);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <div className="bg-blue-600 text-white p-4 flex justify-between">
        <h1>🌍 Travel Website</h1>

        <button
          onClick={() => {
            localStorage.removeItem("user");
            window.location.href = "/";
          }}
          className="bg-white text-blue-600 px-3 py-1 rounded"
        >
          Logout
        </button>
      </div>

      {/* Welcome */}
      <div className="p-6">
        <h2 className="text-xl">Welcome, {user?.username}</h2>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-3 gap-4 p-6">

        <div className="bg-white p-4 rounded shadow">
          <h3>Goa 🏝️</h3>
          <p>Enjoy beaches</p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h3>Manali 🏔️</h3>
          <p>Snow mountains</p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h3>Jaipur 🏰</h3>
          <p>Royal city</p>
        </div>

      </div>
    </div>
  );
}