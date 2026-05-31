//let quotes = []; // temporary in-memory DB (same style as your current setup)
import { pool } from "../config/db.js";

// CREATE QUOTE
export const createQuote = async (req, res) => {
  try {
    const { name, age, vehicle } = req.body;

    const premium = Number(age) < 25 ? 500 : 300;

    const newQuote = {
      id: Date.now(),
      name,
      age,
      vehicle,
      premium,
    };

     const result = await pool.query(
        "INSERT INTO quotes (name, age, vehicle, premium) VALUES ($1, $2, $3, $4) RETURNING *",
        [name,age,vehicle, premium]
      );
   // quotes.push(newQuote);

    return res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Failed to create quote" });
  }
};

// GET ALL QUOTES
export const getQuotes = async (req, res) => {
  try {
    const quotes = await pool.query(
      "SELECT * from quotes"
    );
    return res.status(200).json(quotes.rows);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Failed to fetch quotes" });
  }
};