import { useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import "../styles/login.css";

export default function Login() {
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setError("");

    try {
      const res = await api.post("/auth/login", {
        email,
        password
      });

      login(res.data);

      // 🔥 ROLE-BASED REDIRECT
      if (res.data.role === "admin") {
        window.location = "/admin";
      } else if (res.data.role === "student") {
        window.location = "/student/upload";
      }
    } catch {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>Login</h2>
        <p>Student / Admin Access</p>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Login</button>

        {error && <div className="error">{error}</div>}
      </div>
    </div>
  );
}
