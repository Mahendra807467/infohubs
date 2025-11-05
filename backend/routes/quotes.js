import express from "express";
const router = express.Router();

const QUOTES = [
  "The only way to do great work is to love what you do. – Steve Jobs",
  "Success is not final, failure is not fatal: it is the courage to continue that counts. – Winston Churchill",
  "Start where you are. Use what you have. Do what you can. – Arthur Ashe",
  "It always seems impossible until it's done. – Nelson Mandela"
];

router.get("/random", (req, res) => {
  const random = QUOTES[Math.floor(Math.random() * QUOTES.length)];
  res.json({ quote: random });
});

router.get("/", (req, res) => {
  res.json({ quotes: QUOTES });
});

export default router;
