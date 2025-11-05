import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import weatherRoutes from "./routes/Weather.js";
import currencyRoutes from "./routes/Currency.js";
import quotesRoutes from "./routes/quotes.js";

dotenv.config();

const app = express();

const allowedOrigins = [
  "http://localhost:5173", // Your React/Vite development server
  "http://127.0.0.1:5173", // Sometimes needed for local IP
];

const corsOptions = {
  origin: (origin, callback) => {
    // allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    if (allowedOrigins.indexOf(origin) === -1) {
      const msg = `The CORS policy for this site does not allow access from the specified Origin: ${origin}`;
      return callback(new Error(msg), false);
    }
    return callback(null, true);
  },
  credentials: true, // If you ever use cookies/sessions
};
app.use(cors(corsOptions));
app.use(express.json());

const PORT = process.env.PORT || 4000;

app.get("/", (req, res) => {
  res.json({ message: "InfoHub backend is running" });
});

app.use("/api/weather", weatherRoutes);
app.use("/api/currency", currencyRoutes);
app.use("/api/quotes", quotesRoutes);

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || "Server error" });
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
