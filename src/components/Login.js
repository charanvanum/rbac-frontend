import React, { useState } from "react";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const login = () => {
    if (username === "admin" && password === "password") {
      sessionStorage.setItem("user", username);
      sessionStorage.setItem("role", "ADMIN");
      window.location.href = "/admin";
    } 
    else if (username === "user" && password === "password") {
      sessionStorage.setItem("user", username);
      sessionStorage.setItem("role", "USER");
      window.location.href = "/user";
    } 
    else {
      alert("Invalid Credentials ❌");
    }
  };

  return (
    <div className="container mt-5">
      <h2>Login Page</h2>

      <input
        className="form-control"
        placeholder="Username"
        onChange={(e) => setUsername(e.target.value)}
      />
      <br />

      <input
        className="form-control"
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <br />

      <button className="btn btn-primary" onClick={login}>
        Login
      </button>
    </div>
  );
}

export default Login;