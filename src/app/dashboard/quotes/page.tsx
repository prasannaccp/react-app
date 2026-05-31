"use client";

import { useEffect } from "react";
import { useQuotes } from "@/context/QuoteContext";

export default function QuotesPage() {
  const { quotes, fetchQuotes, loading } = useQuotes();

  useEffect(() => {
    fetchQuotes();
  }, []);

  return (
    <div>
      <h1>Quotes List</h1>

      {loading && <p>Loading...</p>}

      {quotes.length === 0 && !loading && <p>No quotes found</p>}

      {quotes.map((q) => (
        <div key={q.id} style={{ border: "1px solid #ccc", margin: 10,padding: "0px 20px" }}>
          <p><b>Name:</b> {q.name}</p>
          <p><b>Age:</b> {q.age}</p>
          <p><b>Vehicle:</b> {q.vehicle}</p>
          <p><b>Premium:</b> {q.premium}</p>
        </div>
      ))}
    </div>
  );
}