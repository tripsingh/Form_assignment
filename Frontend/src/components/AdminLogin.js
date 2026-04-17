import React, { useState } from "react";

export const AdminLogin = ({ onLogin }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const admins = [
    { user: "Tripti", pass: "1234" },
    { user: "Tripti Singh", pass: "1234" },
  ];

  const handleLogin = () => {
    const user = username.trim();
    const pass = password.trim();
    const found = admins.find((a) => a.user === user && a.pass === pass);

    if (found) {
      onLogin(true);

      setUsername("");
      setPassword("");
    } else {
      alert("Invalid credentials");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleLogin();
    }
  };

  return (
    <div className="form-container">
      <div className="custom-card">
        <h4 className="text-center mb-3">Admin Login</h4>

        <input
          className="form-control my-2"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          onKeyDown={handleKeyPress}
        />

        <input
          className="form-control my-2"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyDown={handleKeyPress}
        />

        <button className="btn w-100 admin-login-btn" onClick={handleLogin}>
          Login
        </button>
      </div>
    </div>
  );
};
