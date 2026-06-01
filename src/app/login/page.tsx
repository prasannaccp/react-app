"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { authService } from "@/services/authService";
import Link from "next/link";
import { validateEmail, validatePassword } from "@/lib/validation";

export default function LoginPage() {
  const { login } = useAuth();
  const [error, setError] = useState("");
    
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


  const handleLogin = async () => {
  setError("");

  const emailError = validateEmail(email, "login");
  const passwordError = validatePassword(password, "login");

  if (emailError || passwordError) {
    setError(emailError || passwordError || "");
    return;
  }

  try {
    const res = await authService.login(email, password);

    if (res.token) {
      localStorage.setItem("token", res.token);
      login(email, password);
    } else {
      setError("Invalid credentials");
    }
  } catch (err) {
    setError("Server error. Please try again.");
  }
};

  return (
    <div className="form-container">
      <h1 className="text-3xl font-bold">Login</h1>
      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ display: "block", marginBottom: "10px" }}
      />
      {error && <p style={{ color: "red" }}>{error}</p>}
      <input
        placeholder="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ display: "block", marginBottom: "10px" }}
      />
      {error && <p style={{ color: "red" }}>{error}</p>}
       <button onClick={handleLogin}>
        Login
      </button>

      <div className="mt-4">
        <Link href="/register">Register</Link>
      </div>
    </div>
  );
}