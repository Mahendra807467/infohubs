import express from "express";
import fetch from 'node-fetch';
const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    const from = (req.query.from || "INR").toUpperCase();
    const to = (req.query.to || "USD").toUpperCase();
    const amount = Number(req.query.amount || 1);

    if (isNaN(amount) || amount < 0) {
      const err = new Error("Invalid amount");
      err.status = 400;
      throw err;
    }

    const url = `https://api.exchangerate.host/convert?from=${from}&to=${to}&amount=${amount}`;
    const r = await fetch(url);

    if (!r.ok) throw new Error(`Currency API failed (${r.status})`);
    const data = await r.json();

    res.json({
      query: { from, to, amount },
      result: data.result,
      rate: data.info?.rate
    });
  } catch (err) {
    next(err);
  }
});

export default router;
