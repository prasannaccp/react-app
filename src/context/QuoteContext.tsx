"use client";

import { createContext, useContext, useState } from "react";
import { quoteService } from "@/services/quoteService";

type Quote = {
  id: number;
  name: string;
  age: number;
  vehicle: string;
  premium: number;
};

type QuoteContextType = {
  quotes: Quote[];
  loading: boolean;
  fetchQuotes: () => Promise<void>;
  addQuote: (quote: Omit<Quote, "id">) => Promise<void>;
};

const QuoteContext = createContext<QuoteContextType | null>(null);

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [loading, setLoading] = useState(false);

  // GET
  const fetchQuotes = async () => {
    try {
      setLoading(true);
      const data = await quoteService.getQuotes();
      setQuotes(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // CREATE
  const addQuote = async (quote: Omit<Quote, "id">) => {
    setLoading(true);
    const newQuote = await quoteService.addQuote(quote);
    setQuotes((prev) => [...prev, newQuote]);
    setLoading(false);
  };

  return (
    <QuoteContext.Provider value={{ quotes, loading, fetchQuotes, addQuote }}>
      {children}
    </QuoteContext.Provider>
  );
}

export function useQuotes() {
  const context = useContext(QuoteContext);
  if (!context) throw new Error("useQuotes must be used inside provider");
  return context;
}
