"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { authService } from "@/services/authService";
// import { useRouter } from "next/navigation";

export default function LoginPage() {
  const { login } = useAuth();
  //const router = useRouter();
    
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


  const handleLogin = async () => {
    try {
      const res = await authService.login(email, password);
      console.log("res: ", res);
      try{
        if (res.token) {
        sessionStorage.setItem("token", res.token);
        login(email, password); // update context
        // router.push("/dashboard");
      } 
      }catch(err){
        console.error(err)
        alert("Error Saving token to session storgae", )
      }
    } catch (err) {
      alert("Server error");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "100px auto" }}>
      <h1>Login</h1>

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ display: "block", marginBottom: "10px" }}
      />

      <input
        placeholder="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ display: "block", marginBottom: "10px" }}
      />

       <button onClick={handleLogin}>
        Login
      </button>
    </div>
  );
}