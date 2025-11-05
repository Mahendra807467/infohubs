import React, { useState } from "react";
import { convertCurrency } from "../Api";


export default function Converter() {
  const [amount, setAmount] = useState(100);
  const [to, setTo] = useState("USD");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  async function handleConvert(e) {
    if (e) e.preventDefault();
    setError("");
    setResult(null);

    const numeric = Number(amount);
    if (!Number.isFinite(numeric) || numeric < 0) {
      setError("Please enter a valid non-negative number for amount");
      return;
    }

    setLoading(true);
    try {
      const res = await convertCurrency("INR", to, numeric);
      setResult(res);
    } catch (err) {
      setError(err.message || "Conversion failed");
    } finally {
      setLoading(false);
    }
  }

  // quick convert buttons
  function quick(amountVal, toVal = "USD") {
    setAmount(amountVal);
    setTo(toVal);
    handleConvert();
  }

  return (
    <div className="card">
      <h2>Currency Converter (INR → USD/EUR)</h2>

      <form className="converter-row" onSubmit={handleConvert}>
        <input
          type="number"
          min="0"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          aria-label="Amount in INR"
        />
        <select value={to} onChange={(e) => setTo(e.target.value)} aria-label="Target currency">
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
        </select>
        <button className="primary" type="submit" disabled={loading}>
          {loading ? "Converting…" : "Convert"}
        </button>
      </form>

      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <button onClick={() => quick(100, "USD")}>100 INR → USD</button>
        <button onClick={() => quick(1000, "USD")}>1,000 INR → USD</button>
        <button onClick={() => quick(1000, "EUR")}>1,000 INR → EUR</button>
      </div>

      {error && <div className="message error">Error: {error}</div>}
      {loading && <div className="message info">Converting…</div>}

      {result && !loading && (
        <div style={{ marginTop: 10 }}>
          <div style={{ fontSize: "1.05rem" }}>
            <strong>{Number(result.query.amount).toLocaleString()} {result.query.from}</strong>
            {" → "}
            <strong>{Number(result.result).toFixed(4)} {result.query.to}</strong>
          </div>
          <div style={{ color: "#666", marginTop: 6 }}>
            Rate: {result.info?.rate ?? "n/a"}
          </div>
        </div>
      )}
    </div>
  );
}
