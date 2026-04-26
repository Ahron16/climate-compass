
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { WeatherProvider, WeatherContext } from './context/WeatherContext'; 
import { Home } from './pages/Home';


const FavoritesPage = () => {
  const { favorites, removeFavorite } = React.useContext(WeatherContext);

  return (
    <div className="max-w-4xl mx-auto p-10 text-center">
      <h2 className="text-3xl font-black mb-8 text-gray-800">Saved Locations</h2>
      {favorites.length === 0 ? (
        <p className="text-gray-500 bg-white p-10 rounded-2xl shadow-sm border border-dashed border-gray-200">
          No favorites added yet.
        </p>
      ) : (
        <div className="grid gap-4">
          {favorites.map((city) => (
            <div key={city} className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-md border border-gray-100">
              <span className="text-xl font-bold text-gray-700">{city}</span>
              <button 
                onClick={() => removeFavorite(city)}
                className="bg-red-100 text-red-600 px-4 py-2 rounded-xl font-bold hover:bg-red-200 transition"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};


function App() {
  return (
    <WeatherProvider>
      <Router>
        <div className="min-h-screen bg-gray-100">
          <nav className="bg-blue-700 p-4 text-white flex justify-center gap-8 shadow-lg">
            <Link to="/" className="font-bold hover:text-blue-200">Home</Link>
            <Link to="/favorites" className="font-bold hover:text-blue-200">Favorites</Link>
          </nav>

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/favorites" element={<FavoritesPage />} />
          </Routes>
        </div>
      </Router>
    </WeatherProvider>
    
  );
  
}

export default App;