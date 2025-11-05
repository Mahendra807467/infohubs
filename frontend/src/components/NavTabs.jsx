import React from "react";

export default function NavTabs({ active, onChange }) {
  return (
    <nav className="tabs">
      <button
        className={active === "weather" ? "active" : ""}
        onClick={() => onChange("weather")}
      >
        Weather
      </button>
      <button
        className={active === "currency" ? "active" : ""}
        onClick={() => onChange("currency")}
      >
        Currency
      </button>
      <button
        className={active === "quotes" ? "active" : ""}
        onClick={() => onChange("quotes")}
      >
        Quotes
      </button>
    </nav>
  );
}
