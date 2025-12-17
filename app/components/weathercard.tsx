import { WeatherData } from "../lib/weather";

interface Props {
  data: WeatherData;
}

export default function WeatherCard({ data }: Props) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md w-80">
      <h2 className="text-2xl text-gray-500 font-bold mb-4">{data.name}</h2>
      <p className="text-xl text-gray-400 font-semibold mb-2">Temperature: {data.main.temp}°C</p>
      <p className="text-lg text-gray-400  mb-2">Humidity: {data.main.humidity}%</p>
      <p className="text-lg text-gray-400">Wind Speed: {data.wind.speed} m/s</p>
    </div>
  );
}