import express from "express";
import fetch from 'node-fetch';
import { validateQueryParam } from "../utils/helpers.js";

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    const city = validateQueryParam(req.query.city, "city");
    const apiKey = process.env.OPENWEATHER_API_KEY;

    if (apiKey) {
      const q = encodeURIComponent(city);
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${q}&units=metric&appid=${apiKey}`;
      const r = await fetch(url);

      if (!r.ok) throw new Error(`Weather API failed (${r.status})`);
      const data = await r.json();

      const result = {
        city: data.name,
        country: data.sys?.country || "",
        temp: data.main?.temp,
        feels_like: data.main?.feels_like,
        weather: data.weather?.[0]?.main,
        description: data.weather?.[0]?.description
      };
      res.json(result);
    } else {
      // fallback mock data
      res.json({
        city,
        country: "IN",
        temp: 28,
        feels_like: 29,
        weather: "Clear",
        description: "mock data"
      });
    }
  } catch (err) {
    next(err);
  }
});

export default router;
