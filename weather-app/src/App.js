import React, { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const API_KEY = "4872cb7a42d4d03f0796715959c69f1a"; // yaha apni API key daalo

  // Weather condition ke hisaab se mood/theme decide karta hai
  const getMood = (main, icon) => {
    if (!main) return "default";
    const condition = main.toLowerCase();
    const isNight = icon && icon.includes("n");

    if (isNight) return "night";
    if (condition.includes("clear")) return "sunny";
    if (condition.includes("cloud")) return "cloudy";
    if (condition.includes("rain") || condition.includes("drizzle"))
      return "rainy";
    if (condition.includes("thunderstorm")) return "stormy";
    if (condition.includes("snow")) return "snowy";
    return "default";
  };

  const fetchWeather = async () => {
    if (!city.trim()) {
      setError("Please enter a city name");
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`,
      );

      if (!response.ok) {
        throw new Error("City not found. Please try again.");
      }

      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      fetchWeather();
    }
  };

  const mood = weather
    ? getMood(weather.weather[0].main, weather.weather[0].icon)
    : "default";

  return (
    <div className={`app-container mood-${mood}`}>
      <div className="weather-card">
        <div className="card-header">
          <h1 className="title">Weather</h1>
          <p className="subtitle">Check live conditions, anywhere</p>
        </div>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <button onClick={fetchWeather} disabled={loading}>
            {loading ? (
              <span className="spinner"></span>
            ) : (
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
                <circle cx="11" cy="11" r="7" stroke="white" strokeWidth="2" />
                <line
                  x1="16.5"
                  y1="16.5"
                  x2="21"
                  y2="21"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
        </div>

        {error && <p className="error-text">{error}</p>}

        {!weather && !error && !loading && (
          <div className="empty-state">
            <p>Search a city to see the weather</p>
          </div>
        )}

        {weather && (
          <div className="weather-info">
            <div className="location-row">
              <h2>
                {weather.name}, {weather.sys.country}
              </h2>
            </div>

            <div className="main-display">
              <img
                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
                alt={weather.weather[0].description}
                className="weather-icon"
              />
              <p className="temperature">
                {Math.round(weather.main.temp)}
                <span className="degree">°C</span>
              </p>
            </div>

            <p className="condition">{weather.weather[0].description}</p>

            <div className="details">
              <div className="detail-item">
                <span className="detail-icon">🌡️</span>
                <span className="value">
                  {Math.round(weather.main.feels_like)}°C
                </span>
                <span className="label">Feels like</span>
              </div>

              <div className="detail-item">
                <span className="detail-icon">💧</span>
                <span className="value">{weather.main.humidity}%</span>
                <span className="label">Humidity</span>
              </div>

              <div className="detail-item">
                <span className="detail-icon">💨</span>
                <span className="value">{weather.wind.speed} m/s</span>
                <span className="label">Wind</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
