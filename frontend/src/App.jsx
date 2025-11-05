import React, { useState } from "react";
import NavTabs from "./components/NavTabs";
import WeatherCard from "./components/WeatherCard";
import Converter from "./components/Converter";
import QuoteBox from "./components/QuoteBox";

export default function App() {
  const [tab, setTab] = useState("weather");

  return (
    <div className="app">
      <header className="app-header">
        <h1>InfoHub</h1>
        <p className="tagline">Weather · Currency · Motivation</p>
      </header>

      <NavTabs active={tab} onChange={setTab} />

      <main className="content">
        {tab === "weather" && <WeatherCard />}
        {tab === "currency" && <Converter />}
        {tab === "quotes" && <QuoteBox />}
      </main>

      <footer className="footer">
        <small>Built for ByteXL — Demo app</small>
      </footer>
    </div>
  );
}
