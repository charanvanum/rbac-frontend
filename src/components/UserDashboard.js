import React, { useState } from "react";

function UserDashboard() {
  const [data, setData] = useState("");
  const role = sessionStorage.getItem("role");

  if (!role) {
    window.location.href = "/";
  }

  const fetchProfile = () => {
    setData("User Profile Data Loaded ✅");
  };

  const logout = () => {
    sessionStorage.clear();
    window.location.href = "/";
  };

  return (
    <div className="container mt-5">
      <h2>User Dashboard</h2>

      <button className="btn btn-success" onClick={fetchProfile}>
        Get Profile
      </button>

      <button className="btn btn-secondary ms-3" onClick={logout}>
        Logout
      </button>

      <p className="mt-3">{data}</p>
    </div>
  );
}

export default UserDashboard;