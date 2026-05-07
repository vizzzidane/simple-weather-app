import { useState } from "react";
import { CloudSun, Droplets, Wind, Eye, Search } from "lucide-react";
import "./App.css";

const weatherData = {
  singapore: {
    city: "Singapore",
    temp: 30,
    condition: "Cloudy",
    humidity: 78,
    wind: 12,
    visibility: 10,
    forecast: ["Rainy", "Cloudy", "Sunny", "Rainy", "Cloudy"],
  },
  tokyo: {
    city: "Tokyo",
    temp: 22,
    condition: "Sunny",
    humidity: 55,
    wind: 8,
    visibility: 16,
    forecast: ["Sunny", "Cloudy", "Sunny", "Rainy", "Sunny"],
  },
  london: {
    city: "London",
    temp: 13,
    condition: "Rainy",
    humidity: 84,
    wind: 18,
    visibility: 7,
    forecast: ["Rainy", "Rainy", "Cloudy", "Sunny", "Cloudy"],
  },
  paris: {
    city: "Paris",
    temp: 18,
    condition: "Cloudy",
    humidity: 67,
    wind: 10,
    visibility: 12,
    forecast: ["Cloudy", "Sunny", "Rainy", "Cloudy", "Sunny"],
  },
  dubai: {
    city: "Dubai",
    temp: 41,
    condition: "Sunny",
    humidity: 30,
    wind: 14,
    visibility: 20,
    forecast: ["Sunny", "Sunny", "Sunny", "Cloudy", "Sunny"],
  },
  sydney: {
    city: "Sydney",
    temp: 24,
    condition: "Sunny",
    humidity: 61,
    wind: 11,
    visibility: 15,
    forecast: ["Sunny", "Rainy", "Cloudy", "Sunny", "Cloudy"],
  },
  seoul: {
    city: "Seoul",
    temp: 16,
    condition: "Rainy",
    humidity: 80,
    wind: 17,
    visibility: 9,
    forecast: ["Rainy", "Cloudy", "Rainy", "Sunny", "Cloudy"],
  },
  mumbai: {
    city: "Mumbai",
    temp: 33,
    condition: "Sunny",
    humidity: 70,
    wind: 9,
    visibility: 13,
    forecast: ["Sunny", "Cloudy", "Rainy", "Rainy", "Sunny"],
  },
  newyork: {
    city: "New York",
    temp: 20,
    condition: "Cloudy",
    humidity: 71,
    wind: 13,
    visibility: 11,
    forecast: ["Cloudy", "Sunny", "Rainy", "Cloudy", "Sunny"],
  },
};

const backgrounds = {
  Sunny: "linear-gradient(135deg, #f59e0b, #f97316, #fb7185)",
  Cloudy: "linear-gradient(135deg, #64748b, #334155, #0f172a)",
  Rainy: "linear-gradient(135deg, #1e3a8a, #0f172a, #020617)",
};

function App() {
  const [query, setQuery] = useState("");
  const [weather, setWeather] = useState(weatherData.singapore);
  const [error, setError] = useState("");

  function searchWeather() {
    const key = query.trim().toLowerCase().replace(/\s+/g, "");
    const result = weatherData[key];

    if (!result) {
      setError("City not found. Try Singapore, Tokyo, London, Paris, Dubai, Sydney, Seoul, Mumbai, or New York.");
      return;
    }

    setWeather(result);
    setError("");
    setQuery("");
  }

  return (
    <main className="app" style={{ background: backgrounds[weather.condition] }}>
      <div className="overlay" />

      <section className="container">
        <header className="header">
          <div>
            <p className="small-text">LIVE WEATHER</p>
            <h1>Weather Dashboard</h1>
          </div>
          <CloudSun size={48} />
        </header>

        <div className="search-bar">
          <input
            placeholder="Search city..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && searchWeather()}
          />
          <button onClick={searchWeather}>
            <Search size={20} />
          </button>
        </div>

        {error && <p className="error">{error}</p>}

        <section className="weather-card">
          <div>
            <h2>{weather.city}</h2>
            <p className="condition">{weather.condition}</p>
          </div>
          <div className="temperature">{weather.temp}°C</div>
        </section>

        <section className="details-grid">
          <Card icon={<Droplets />} label="Humidity" value={`${weather.humidity}%`} />
          <Card icon={<Wind />} label="Wind" value={`${weather.wind} km/h`} />
          <Card icon={<Eye />} label="Visibility" value={`${weather.visibility} km`} />
        </section>

        <section className="forecast">
          <h3>5-Day Forecast</h3>
          <div className="forecast-grid">
            {weather.forecast.map((item, index) => (
              <div className="forecast-card" key={index}>
                <p>Day {index + 1}</p>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}

function Card({ icon, label, value }) {
  return (
    <div className="detail-card">
      <div className="icon">{icon}</div>
      <p>{label}</p>
      <h4>{value}</h4>
    </div>
  );
}

export default App;