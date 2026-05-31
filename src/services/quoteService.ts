import { API_BASE_URL } from "@/lib/api";

// const BASE_URL = "http://localhost:5001/api";

export const quoteService = {
  getQuotes: async () => {
    const res = await fetch(`${API_BASE_URL}/quotes/allQuotes`);
    return res.json();
  },

  addQuote: async (quote: any) => {
    const res = await fetch(`${API_BASE_URL}/quotes/createQuote`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(quote),
    });

    return res.json();
  },
};