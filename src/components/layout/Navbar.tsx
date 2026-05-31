"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav style={{ display: "flex", gap: "10px", padding: "10px" }}>
      <Link href="/">Home</Link>
      <Link href="/dashboard">Dashboard</Link>

      {!user ? (
        <Link href="/login">Login</Link>
      ) : (
        <>
        <Link href="/register">Register</Link>
        <button onClick={logout}>Logout</button>
        </>
      )}
      {user && <span>Hi, {user.email}</span>}
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px 20px",
    borderBottom: "1px solid #ddd",
  },
  logo: {
    fontWeight: "bold",
  },
  links: {
    display: "flex",
    gap: "15px",
  },
  link: {
    textDecoration: "none",
    color: "white",
  },
  active: {
    textDecoration: "none",
    color: "blue",
    fontWeight: "bold",
  },
};