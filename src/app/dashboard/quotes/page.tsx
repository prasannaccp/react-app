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
      <h1 className="text-3xl font-bold">Quotes List</h1>

      {loading && <p>Loading...</p>}

      {quotes.length === 0 && !loading && <p>No quotes found</p>}

      {quotes.map((q) => (
        <div key={q.id}  className="list-container">
          <p><b>Name:</b> {q.name}</p>
          <p><b>Age:</b> {q.age}</p>
          <p><b>Vehicle:</b> {q.vehicle}</p>
          <p><b>Premium:</b> {q.premium}</p>
        </div>
      ))}
    </div>
  );
}