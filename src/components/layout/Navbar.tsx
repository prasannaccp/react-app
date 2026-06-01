"use client";

import Link from "next/link";
import { AuthContext } from "@/context/AuthContext";
import { useContext } from "react";

export default function Navbar() {
  const context= useContext(AuthContext);
  if (!context) {
    return <div>No Auth Provider Found</div>;
  }

  const {user, logout} = context;

  return (
    <nav style={styles.nav}>
      <div style={styles.left}>
        <Link href="/" style={styles.link}>Home</Link>
        <Link href="/dashboard" style={styles.link}>Dashboard</Link>
      </div>

      <div style={styles.right}>
        {!user ? (
          <>
            <Link href="/login" style={styles.link}>Login</Link>
          </>
        ) : (
          <>
            <span>Hi, {user.email}</span>
            <button onClick={logout}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 20px",
    borderBottom: "1px solid #ddd",
  },

  left: {
    display: "flex",
    gap: "20px",
  },

  right: {
    display: "flex",
    gap: "15px",
    alignItems: "center",
  },
  link: {
    textDecoration: "none",
    color: "#333",
    fontWeight: "500",
  }
};