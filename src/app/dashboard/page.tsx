"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";

export default function DashboardPage() {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push("/login");
    }
  }, [user]);

  if (!user) return null;

  return (
    <div>
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <p>Welcome {user.email}</p>
      <Link href="/dashboard/create-quote" style={{marginRight:"20px"}}>Create Quote</Link>
      <Link href="/dashboard/quotes">View Quotes</Link>
    </div>
  );
}