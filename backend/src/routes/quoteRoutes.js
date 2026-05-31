import express from "express";
import { createQuote,getQuotes } from "../controllers/quoteController.js";

const router = express.Router();

router.post("/createQuote", createQuote);
router.get("/allQuotes", getQuotes);

export default router;