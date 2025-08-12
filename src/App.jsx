import { useState, useEffect } from "react";
import { cities } from "./data/Cities"; // Mumbai, London, Tokyo, etc.
import WeatherMainCard from "./components/WeatherMainCard";
import WeatherCityCard from "./components/WeatherCityCard";
import SearchBar from "./components/SearchBar";
import UnitToggle from "./components/UnitToggle";
import { weatherCodeToText, codeToIcon } from "./utils/WeatherFnc";
export default function App() {
  const [unit, setUnit] = useState("C");
  const [mainCityWeather, setMainCityWeather] = useState(null);
  const [otherCitiesWeather, setOtherCitiesWeather] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // fetch all default cities
  useEffect(() => {
    fetchInitialCities();
  }, []);

  async function fetchInitialCities() {
    setLoading(true);
    setError("");
    try {
      const weatherArray = await Promise.all(
        cities.map(async (city) => {
          const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current_weather=true`;
          const res = await fetch(url);
          const data = await res.json();
          const cw = data.current_weather;
          return {
            city: city.name,
            temperatureC: cw.temperature,
            temperatureF: (cw.temperature * 9) / 5 + 32,
            condition: weatherCodeToText(cw.weathercode),
            icon: codeToIcon(cw.weathercode),
            wind: `${cw.windspeed} km/h`,
            humidity: null,
          };
        })
      );
      setMainCityWeather(weatherArray[0]); // first city (e.g., Mumbai)
      setOtherCitiesWeather(weatherArray.slice(1));
    } catch {
      setError("Failed to load cities!");
    }
    setLoading(false);
  }

  // 🔹 Handle search for any new city
  const handleSearch = async (cityName) => {
    if (!cityName.trim()) return;
    setLoading(true);
    setError("");
    try {
      const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
        cityName
      )}`;
      const geoRes = await fetch(geoUrl);
      const geoData = await geoRes.json();
      if (geoData.results?.length) {
        const { latitude, longitude, name } = geoData.results[0];
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
        const res = await fetch(weatherUrl);
        const data = await res.json();
        const cw = data.current_weather;
        setMainCityWeather({
          city: name,
          temperatureC: cw.temperature,
          temperatureF: (cw.temperature * 9) / 5 + 32,
          condition: weatherCodeToText(cw.weathercode),
          icon: codeToIcon(cw.weathercode),
          wind: `${cw.windspeed} km/h`,
          humidity: null,
        });
      } else {
        setError("City not found!");
      }
    } catch {
      setError("Error fetching city!");
    }
    setLoading(false);
    setSearch("");
  };

  return (
    <div className='min-h-screen bg-gradient-to-tr from-blue-200 via-blue-50 to-pink-100 p-6'>
      <div className='max-w-4xl flex flex-col items-center mx-auto space-y-6'>
        <SearchBar
          value={search}
          onChange={setSearch}
          onSearch={handleSearch}
        />
        <UnitToggle unit={unit} setUnit={setUnit} />

        {loading && <div className='text-center'>Searching...</div>}
        {error && <div className='text-red-500'>{error}</div>}

        {loading ? (
          <div className='bg-white rounded-2xl w-[400px] border border-gray-200 shadow-lg p-8 flex flex-col items-center'></div>
        ) : (
          mainCityWeather &&
          !loading && <WeatherMainCard cityData={mainCityWeather} unit={unit} />
        )}

        {/* Other Cities */}
        {otherCitiesWeather.length > 0 && (
          <div className='mt-8 w-full overflow-x-auto flex gap-4 pb-2'>
            {otherCitiesWeather.map((c) => (
              <WeatherCityCard
                key={c.city}
                city={c.city}
                temp={
                  unit === "C"
                    ? Math.trunc(c.temperatureC)
                    : Math.trunc(c.temperatureF)
                }
                condition={c.condition}
                icon={c.icon}
                unit={unit}
              />
            ))}
          </div>
        )}
      </div>
      <footer>
        <p className='text-center text-gray-500 font-semibold'>
          &copy; [<i>Danesh</i>]
        </p>
      </footer>
    </div>
  );
}
