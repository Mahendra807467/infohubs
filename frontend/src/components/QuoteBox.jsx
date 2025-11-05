import React, { useEffect, useState } from "react";
import { fetchRandomQuote } from "../Api";

/**
 * QuoteBox
 * - fetches /api/quotes/random
 * - supports manual refresh and copy-to-clipboard
 */
export default function QuoteBox() {
  const [quote, setQuote] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function load() {
    setError("");
    setLoading(true);
    setQuote("");
    try {
      const res = await fetchRandomQuote();
      setQuote(res.quote || "");
    } catch (err) {
      setError(err.message || "Could not load quote");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function copyText() {
    if (!quote) return;
    try {
      await navigator.clipboard.writeText(quote);
      // small user feedback — using alert for simplicity
      alert("Quote copied to clipboard");
    } catch {
      alert("Unable to copy");
    }
  }

  return (
    <div className="card">
      <h2>Motivational Quote</h2>

      {loading && <div className="message info">Loading quote…</div>}
      {error && <div className="message error">Error: {error}</div>}

      {!loading && quote && (
        <div>
          <p style={{ fontSize: "1.05rem", marginBottom: 10 }}>“{quote}”</p>
          <div style={{ display: "flex", gap: 8 }}>
            <button className="primary" onClick={load}>New Quote</button>
            <button onClick={copyText}>Copy</button>
          </div>
        </div>
      )}
    </div>
  );
}
