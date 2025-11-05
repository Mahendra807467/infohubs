export const BASE = "http://localhost:4000"; // backend URL

// frontend/src/api.js
// Centralized API helper for InfoHub frontend
// - Works with Vite proxy (relative /api paths).
// - Accepts optional `options` (e.g. { signal }) so AbortController can be used.
// - Returns parsed JSON or throws Error with helpful message.


/**
 * safeFetch: wrapper around fetch that returns parsed JSON and throws rich errors.
 * @param {string} url - full or relative URL
 * @param {object} options - fetch options (headers, signal, etc.)
 */
async function safeFetch(url, options = {}) {
  try {
    const resp = await fetch(url, options);

    // try to read response body (text) for debugging when status is not ok
    if (!resp.ok) {
      let bodyText = "";
      try { bodyText = await resp.text(); } catch  { /* ignore */ }
      throw new Error(`Request failed: ${resp.status} ${resp.statusText} ${bodyText ? " — " + bodyText : ""}`);
    }

    // parse JSON
    const data = await resp.json().catch(() => {
      throw new Error("Failed to parse JSON from response");
    });

    return data;
  } catch (err) {
    // If fetch was aborted, propagate AbortError
    if (err.name === "AbortError") throw err;
    // Re-throw with message for components to show
    throw new Error(err.message || "Network error");
  }
}

/**
 * fetchWeather(city, options?)
 * GET /api/weather?city=CityName
 * options can include { signal } for aborting
 */
export function fetchWeather(city, options = {}) {
  if (!city || !String(city).trim()) {
    return Promise.reject(new Error("City is required"));
  }
  const url = `${BASE}/api/weather?city=${encodeURIComponent(String(city).trim())}`;
  return safeFetch(url, { method: "GET", ...options });
}

/**
 * convertCurrency(from, to, amount, options?)
 * GET /api/currency?from=INR&to=USD&amount=100
 * Returns backend shape: { query: {...}, result, info: { rate } }
 */
export function convertCurrency(from = "INR", to = "USD", amount = 1, options = {}) {
  if (!from || !to) return Promise.reject(new Error("Currency codes required"));
  const url = `${BASE}/api/currency?from=${encodeURIComponent(String(from))}&to=${encodeURIComponent(String(to))}&amount=${encodeURIComponent(String(amount))}`;
  return safeFetch(url, { method: "GET", ...options });
}

/**
 * fetchRandomQuote(options?)
 * GET /api/quotes/random
 * Returns { quote: "..." }
 */
export function fetchRandomQuote(options = {}) {
  const url = `${BASE}/api/quotes/random`;
  return safeFetch(url, { method: "GET", ...options });
}

/* Optional: export BASE in case other modules need it */
export const BASE_URL = BASE;
