"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authService } from "@/services/authService";
import { validateEmail, validatePassword } from "@/lib/validation";

export default function RegisterPage() {
  const router = useRouter();
  

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");


  const handleRegister = async () => {
  setError("");

  const emailError = validateEmail(email, "register");
const passwordError = validatePassword(password, "register");

  if (emailError || passwordError) {
    setError(emailError || passwordError || "");
    return;
  }

  if (password !== confirmPassword) {
    setError("Passwords do not match");
    return;
  }

  try {
    await authService.register(email, password);

    router.push("/login");
  } catch (err) {
    setError("Registration failed. Try again.");
  }
};

  return (
    <div className="form-container" style={styles.container}>
       <h1 className="text-3xl font-bold">Register</h1>
      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={styles.input}
      />
      {error && <p style={{ color: "red" }}>{error}</p>}

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={styles.input}
      />
      {error && <p style={{ color: "red" }}>{error}</p>}
      <input
        type="password"
        placeholder="Confirm Password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        style={styles.input}
      />
      {error && <p style={styles.error}>{error}</p>}

      <button
      className={`btn ${!email || !password || !confirmPassword ? "opacity-50 cursor-not-allowed" : ""}`}
      style={styles.button}
        onClick={handleRegister}
        disabled={!email || !password || !confirmPassword}
      >
        Create Account
      </button>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "400px",
    margin: "100px auto",
    display: "flex",
    flexDirection: "column" as const,
    gap: "10px",
  },
  input: {
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "5px",
  },
  button: {
    padding: "10px",
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    cursor: "pointer",
    borderRadius: "5px",
  },
  error: {
    color: "red",
  },
};