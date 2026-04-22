import React, { useState } from "react";

function AdminDashboard() {
  const [data, setData] = useState("");
  const role = sessionStorage.getItem("role");

  if (role !== "ADMIN") {
    alert("Access Denied ❌");
    window.location.href = "/";
  }

  const fetchAdminData = () => {
    setData("Admin Dashboard Data Loaded ✅");
  };

  const logout = () => {
    sessionStorage.clear();
    window.location.href = "/";
  };

  return (
    <div className="container mt-5">
      <h2>Admin Dashboard</h2>

      <button className="btn btn-danger" onClick={fetchAdminData}>
        Get Admin Data
      </button>

      <button className="btn btn-secondary ms-3" onClick={logout}>
        Logout
      </button>

      <p className="mt-3">{data}</p>
    </div>
  );
}

export default AdminDashboard;