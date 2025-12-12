import { useState, useEffect } from 'react';
import './App.css';
import CoinList from './components/CoinList';
import NewsFeed from './components/NewsFeed';
import CoinDetails from './components/CoinDetails';
import SearchBar from './components/SearchBar';
import Favorites from './components/Favorites';

const API_BASE_URL = 'http://localhost:4000/api';

function App() {
  const [coins, setCoins] = useState([]);
  const [news, setNews] = useState([]);
  const [selectedCoin, setSelectedCoin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchResults, setSearchResults] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [activeTab, setActiveTab] = useState('prices');

  // Load favorites from localStorage on mount
  useEffect(() => {
    const savedFavorites = localStorage.getItem('cryptoFavorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  // Save favorites to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('cryptoFavorites', JSON.stringify(favorites));
  }, [favorites]);

  // Fetch popular coins
  useEffect(() => {
    fetchPopularCoins();
  }, []);

  // Fetch news
  useEffect(() => {
    fetchNews();
    const newsInterval = setInterval(fetchNews, 60000); // Refresh every minute
    return () => clearInterval(newsInterval);
  }, []);

  // Refresh prices periodically
  useEffect(() => {
    const priceInterval = setInterval(() => {
      if (activeTab === 'prices' && !selectedCoin) {
        fetchPopularCoins();
      }
    }, 30000); // Refresh every 30 seconds
    return () => clearInterval(priceInterval);
  }, [activeTab, selectedCoin]);

  const fetchPopularCoins = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`${API_BASE_URL}/prices/popular`);
      if (!response.ok) throw new Error('Failed to fetch coins');
      const data = await response.json();
      setCoins(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchNews = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/news?limit=10`);
      if (!response.ok) throw new Error('Failed to fetch news');
      const data = await response.json();
      setNews(data);
    } catch (err) {
      console.error('Error fetching news:', err);
    }
  };

  const handleCoinSelect = async (coinId) => {
    try {
      setLoading(true);
      setError(null);
      setSelectedCoin(null); // Clear previous selection
      const response = await fetch(`${API_BASE_URL}/prices/${coinId}`);
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to fetch coin details');
      }
      const data = await response.json();
      console.log('Coin details received:', data); // Debug log
      setSelectedCoin(data);
      setActiveTab('prices'); // Stay on prices tab to show details
    } catch (err) {
      console.error('Error fetching coin details:', err);
      setError(err.message);
      setSelectedCoin(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }
    try {
      const response = await fetch(`${API_BASE_URL}/prices/search/${encodeURIComponent(query)}`);
      if (!response.ok) throw new Error('Failed to search');
      const data = await response.json();
      setSearchResults(data.slice(0, 10)); // Limit to 10 results
    } catch (err) {
      console.error('Search error:', err);
      setSearchResults([]);
    }
  };

  const handleAddFavorite = (coin) => {
    const coinData = {
      id: coin.id,
      name: coin.name,
      symbol: coin.symbol,
      image: coin.image || coin.large || coin.thumb
    };
    if (!favorites.find(f => f.id === coinData.id)) {
      setFavorites([...favorites, coinData]);
    }
  };

  const handleRemoveFavorite = (coinId) => {
    setFavorites(favorites.filter(f => f.id !== coinId));
  };

  const handleBackToPrices = () => {
    setSelectedCoin(null);
    setActiveTab('prices');
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🚀 Crypto Pulse Wire</h1>
        <p>Live cryptocurrency prices & news</p>
      </header>

      <nav className="app-nav">
        <button
          className={activeTab === 'prices' ? 'active' : ''}
          onClick={() => {
            setActiveTab('prices');
            setSelectedCoin(null);
          }}
        >
          Prices
        </button>
        <button
          className={activeTab === 'news' ? 'active' : ''}
          onClick={() => setActiveTab('news')}
        >
          News
        </button>
        <button
          className={activeTab === 'favorites' ? 'active' : ''}
          onClick={() => setActiveTab('favorites')}
        >
          Favorites ({favorites.length})
        </button>
      </nav>

      <div className="app-content">
        {activeTab === 'prices' && (
          <>
            <SearchBar onSearch={handleSearch} />
            {searchResults.length > 0 && (
              <div className="search-results">
                <h3>Search Results</h3>
                <div className="coin-grid">
                  {searchResults.map((coin) => (
                    <div
                      key={coin.id}
                      className="coin-card search-result"
                      onClick={() => handleCoinSelect(coin.id)}
                    >
                      <img src={coin.large || coin.thumb} alt={coin.name} />
                      <div>
                        <h4>{coin.name}</h4>
                        <p>{coin.symbol}</p>
                      </div>
                      <button
                        className="favorite-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAddFavorite(coin);
                        }}
                        title="Add to favorites"
                      >
                        ⭐
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {error && !selectedCoin && (
              <div className="error">
                <h3>⚠️ Error</h3>
                <p>{error}</p>
                <button onClick={() => { setError(null); setSelectedCoin(null); }}>Dismiss</button>
              </div>
            )}
            {loading && !selectedCoin ? (
              <div className="loading">
                <div className="spinner"></div>
                <p>Loading coin details...</p>
              </div>
            ) : selectedCoin ? (
              <CoinDetails
                coin={selectedCoin}
                onBack={handleBackToPrices}
                onAddFavorite={handleAddFavorite}
                isFavorite={favorites.some(f => f.id === selectedCoin?.id)}
              />
            ) : (
              <CoinList
                coins={coins}
                loading={loading}
                error={error}
                onCoinSelect={handleCoinSelect}
                onAddFavorite={handleAddFavorite}
                favorites={favorites}
              />
            )}
          </>
        )}

        {activeTab === 'news' && (
          <NewsFeed news={news} />
        )}

        {activeTab === 'favorites' && (
          <Favorites
            favorites={favorites}
            onCoinSelect={handleCoinSelect}
            onRemoveFavorite={handleRemoveFavorite}
          />
        )}
      </div>
    </div>
  );
}

export default App;


