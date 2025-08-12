
export default function WeatherMainCard({ cityData, unit }) {
  const temp = unit === "C" ? cityData.temperatureC : cityData.temperatureF;
  return (
    <div className="bg-white rounded-2xl w-[400px] border border-gray-200 shadow-lg p-8 flex flex-col items-center">
      <div className="mb-2 text-2xl font-bold">{cityData.city}</div>
      <div className="text-5xl font-semibold">{Math.round(temp)}°{unit}</div>
      <div className="text-lg text-gray-600">{cityData.condition}</div>
      <div className="mt-4 flex gap-6 text-sm text-gray-500">
        {cityData.humidity && <span>💧 {cityData.humidity}% Humidity</span>}
        <span>🌬 {cityData.wind}</span>
      </div>
    </div>
  );
}
