"use client";

import {useState} from 'react';
import WeatherCard from './components/weathercard';
import { getWeather } from './lib/weather';
import { WeatherData } from './lib/weather';

export default function Home() {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async () => {
    try {
      setError('')
      const data = await getWeather(city);
      setWeatherData(data);
    } catch {
      setError('city not found');
      setWeatherData(null);
    }
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24 bg-gray-200">
      <h1 className="text-4xl font-bold mb-8 text-gray-800">Welcome to the Weather Dashboard</h1>
      <p className="mt-4 text-lg text-gray-800">
        Get real-time weather updates and forecasts for your favorite locations.
      </p>
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city name"
        className="border p-2 rounded-md border-gray-500 mb-4 bg-gray-200 text-gray-600 focus:outline-none focus:ring-1 focus:ring-gray-500"
      />
      <button
        onClick={handleSearch}
        className="bg-blue-500 px-4 py-2 rounded text-medium text-white"
      >
        Search
      </button>
      {error && <p className="text-red-500 mt-4">{error}</p>}

      {weatherData && <WeatherCard data={weatherData} />}

    </main>
  );
}
