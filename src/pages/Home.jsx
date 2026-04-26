import { useState, useContext } from 'react';
import { useFetch } from '../hooks/useFetch';
import { WeatherContext } from '../context/WeatherContext';
import { SearchBar } from '../components/SearchBar';
import { getOutfitSuggestion } from '../utils/dataHelpers';

const API_KEY = "6674081f7d9460a849b5fa351158aec3"; 

export const Home = () => {
  const [city, setCity] = useState("Manila");
  const { addFavorite } = useContext(WeatherContext);
  
  const { data, loading, error } = useFetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
  );

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <SearchBar onSearch={setCity} />

      {loading && <p className="text-center">Loading weather...</p>}
      {error && <p className="text-red-500 text-center">Error: {error}</p>}

      {data && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-blue-500">
            <h2 className="text-2xl font-bold">{data.name}</h2>
            <p className="text-4xl font-black my-2">{Math.round(data.main.temp)}°C</p>
            <p className="text-gray-500 capitalize">{data.weather[0].description}</p>
            <button 
              onClick={() => addFavorite(data.name)}
              className="mt-4 text-sm text-blue-500 font-bold hover:underline"
            >
              + Add to Favorites
            </button>
          </div>

          <div className="bg-orange-50 p-6 rounded-xl shadow-lg border-t-4 border-orange-500">
            <h3 className="font-bold text-lg mb-2">👕 Outfit Suggestion</h3>
            {(() => {
              const outfit = getOutfitSuggestion(data.main.temp, data.weather[0].description);
              return (
                <ul className="text-sm space-y-1">
                  <li><strong>Top:</strong> {outfit.top}</li>
                  <li><strong>Bottom:</strong> {outfit.bottom}</li>
                  <li><strong>Extra:</strong> {outfit.extra}</li>
                </ul>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
};