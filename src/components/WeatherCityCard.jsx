// components/WeatherCityCard.jsx
const WeatherCityCard = ({ city, temp, condition, icon, unit }) => (
    <div className="bg-gradient-to-br from-blue-100 to-blue-300 rounded-xl shadow p-4 flex flex-col items-center min-w-[150px] mx-2">
      <div className="font-bold">{city}</div>
      <div className="text-2xl">{temp}°{unit}</div>
      <div className="text-gray-600 text-sm">{condition}</div>
    </div>
  );

export default WeatherCityCard;