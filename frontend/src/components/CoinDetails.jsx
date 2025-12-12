import { useState, useEffect } from 'react';
import './CoinDetails.css';

const API_BASE_URL = 'http://localhost:4000/api';

function CoinDetails({ coin, onBack, onAddFavorite, isFavorite }) {
  const [news, setNews] = useState([]);
  const [loadingNews, setLoadingNews] = useState(true);

  // Safety check
  if (!coin) {
    return (
      <div className="error">
        <h3>⚠️ Error</h3>
        <p>No coin data available</p>
        <button onClick={onBack}>← Back to Prices</button>
      </div>
    );
  }

  useEffect(() => {
    if (coin && coin.id) {
      fetchCoinNews();
    }
  }, [coin?.id]);

  const fetchCoinNews = async () => {
    try {
      setLoadingNews(true);
      const symbol = coin.symbol?.toUpperCase();
      if (symbol) {
        const response = await fetch(`${API_BASE_URL}/news?currency=${symbol}&limit=5`);
        if (response.ok) {
          const data = await response.json();
          setNews(data);
        }
      }
    } catch (err) {
      console.error('Error fetching coin news:', err);
    } finally {
      setLoadingNews(false);
    }
  };

  const marketData = coin.market_data || {};
  const currentPrice = marketData.current_price?.usd || 0;
  const priceChange24h = marketData.price_change_percentage_24h || 0;
  const marketCap = marketData.market_cap?.usd || 0;
  const volume24h = marketData.total_volume?.usd || 0;
  const high24h = marketData.high_24h?.usd || 0;
  const low24h = marketData.low_24h?.usd || 0;

  // Get image from various possible locations
  const coinImage = coin.image?.large || coin.image?.small || coin.image?.thumb || coin.large || coin.small || coin.thumb;

  return (
    <div className="coin-details">
      <div className="details-header">
        <button className="back-btn" onClick={onBack}>← Back to Prices</button>
        <button
          className={`favorite-btn-large ${isFavorite ? 'active' : ''}`}
          onClick={() => onAddFavorite(coin)}
          title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          {isFavorite ? '⭐ Favorited' : '☆ Add to Favorites'}
        </button>
      </div>

      <div className="details-content">
        <div className="details-main">
          <div className="coin-header">
            {coinImage && <img src={coinImage} alt={coin.name || 'Coin'} />}
            <div>
              <h1>{coin.name || 'Unknown Coin'}</h1>
              <p className="symbol">{(coin.symbol || '').toUpperCase()}</p>
            </div>
          </div>

          <div className="price-section">
            <div className="current-price">
              ${currentPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 6 })}
            </div>
            <div className={`price-change ${priceChange24h >= 0 ? 'positive' : 'negative'}`}>
              {priceChange24h >= 0 ? '↑' : '↓'} {Math.abs(priceChange24h).toFixed(2)}% (24h)
            </div>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-label">Market Cap</div>
              <div className="stat-value">${(marketCap / 1e9).toFixed(2)}B</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">24h Volume</div>
              <div className="stat-value">${(volume24h / 1e9).toFixed(2)}B</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">24h High</div>
              <div className="stat-value">${high24h.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">24h Low</div>
              <div className="stat-value">${low24h.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
            </div>
          </div>

          {coin.description?.en && (
            <div className="description">
              <h3>About {coin.name}</h3>
              <p>{coin.description.en.substring(0, 500)}...</p>
            </div>
          )}
        </div>

        <div className="news-section">
          <h3>Latest News</h3>
          {loadingNews ? (
            <div className="loading">Loading news...</div>
          ) : news.length > 0 ? (
            <div className="news-list">
              {news.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="news-item"
                >
                  <h4>{item.title}</h4>
                  <div className="news-meta">
                    <span>{item.source}</span>
                    <span>{new Date(item.published_at).toLocaleDateString()}</span>
                  </div>
                </a>
              ))}
            </div>
          ) : (
            <p className="no-news">No recent news found for this coin.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default CoinDetails;


