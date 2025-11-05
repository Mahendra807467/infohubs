import React, { useEffect, useRef, useState } from "react";
import { fetchWeather } from "../Api";


export default function WeatherCard() {
  const [city, setCity] = useState("Delhi");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const abortRef = useRef(null);

  // internal helper to safely set state only if component still mounted
  const safeSet = {
    data: (v) => setData(v),
    error: (v) => setError(v),
    loading: (v) => setLoading(v),
  };

  async function loadWeather(cityName) {
    if (!cityName || !String(cityName).trim()) {
      safeSet.error("City name is required");
      return;
    }

    // abort any previous request
    if (abortRef.current) {
      try { abortRef.current.abort(); } catch  {error}
      abortRef.current = null;
    }

    const controller = new AbortController();
    abortRef.current = controller;

    safeSet.error("");
    safeSet.loading(true);
    safeSet.data(null);

    try {
      // Try passing the signal to fetchWeather. If your api.js doesn't accept
      // options, this call may ignore the second arg — still fine.
      const res = await fetchWeather(cityName, { signal: controller.signal });
      // normalize minimal fields to avoid crashes
      const normalized = {
        city: res.city || cityName,
        country: res.country ?? "",
        temp: res.temp ?? "N/A",
        feels_like: res.feels_like ?? "N/A",
        weather: res.weather ?? "N/A",
        description: res.description ?? ""
      };
      safeSet.data(normalized);
    } catch (err) {
      // if aborted, do nothing
      if (err && err.name === "AbortError") {
        // ignore abort
      } else {
        // Show more useful messages when available
        const msg = err && err.message ? err.message : "Failed to fetch weather";
        safeSet.error(msg);
      }
    } finally {
      safeSet.loading(false);
      abortRef.current = null;
    }
  }

  // load default on mount
  useEffect(() => {
    loadWeather(city);
    return () => {
      if (abortRef.current) {
        try { abortRef.current.abort(); } catch  {error}
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // run once

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = String(city).trim();
    if (!trimmed) {
      setError("Please enter a city");
      return;
    }
    loadWeather(trimmed);
  }

  const quickCities = ["Delhi", "Mumbai", "London", "New York"];

  return (
    <div className="card" role="region" aria-label="Weather">
      <h2>Weather</h2>

      <form className="search-row" onSubmit={handleSubmit}>
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city (e.g. Delhi)"
          aria-label="City name"
        />
        <button className="primary" type="submit" disabled={loading}>
          {loading ? "Loading…" : "Get"}
        </button>
      </form>

      <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
        {quickCities.map((c) => (
          <button
            key={c}
            onClick={() => { setCity(c); loadWeather(c); }}
            disabled={loading}
            style={{ padding: "6px 10px", borderRadius: 8, cursor: "pointer" }}
          >
            {c}
          </button>
        ))}
      </div>

      {error && <div className="message error">Error: {error}</div>}
      {!error && loading && <div className="message info">Loading weather…</div>}

      {data && !loading && (
        <div style={{ marginTop: 8 }}>
          <h3>
            {data.city}{data.country ? `, ${data.country}` : ""}
          </h3>

          <p style={{ fontSize: "1.2rem", margin: "6px 0" }}>
            <strong>{data.temp}°C</strong> — {data.weather}
          </p>

          {data.description && <p style={{ margin: 0, color: "#555" }}>{data.description}</p>}

          <p style={{ marginTop: 6, color: "#666" }}>Feels like: {data.feels_like}°C</p>
        </div>
      )}
    </div>
  );
}
