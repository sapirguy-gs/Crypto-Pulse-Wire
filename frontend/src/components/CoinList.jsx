import './CoinList.css';

function CoinList({ coins, loading, error, onCoinSelect, onAddFavorite, favorites }) {
  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading cryptocurrency prices...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error">
        <h3>⚠️ Error</h3>
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>Retry</button>
      </div>
    );
  }

  if (coins.length === 0) {
    return (
      <div className="loading">
        <p>No coins found</p>
      </div>
    );
  }

  return (
    <div className="coin-list">
      <h2>Popular Cryptocurrencies</h2>
      <div className="coin-grid">
        {coins.map((coin) => {
          const isFavorite = favorites.some(f => f.id === coin.id);
          const change24h = coin.price_change_24h || 0;
          const isPositive = change24h >= 0;

          return (
            <div
              key={coin.id}
              className="coin-card"
              onClick={() => onCoinSelect(coin.id)}
            >
              <button
                className={`favorite-btn ${isFavorite ? 'active' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  if (isFavorite) {
                    // Could add remove functionality here
                  } else {
                    onAddFavorite(coin);
                  }
                }}
                title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
              >
                {isFavorite ? '⭐' : '☆'}
              </button>
              <img src={coin.image} alt={coin.name} />
              <h3>{coin.name}</h3>
              <p className="symbol">{coin.symbol}</p>
              <div className="price">${coin.current_price?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
              <div className={`change ${isPositive ? 'positive' : 'negative'}`}>
                {isPositive ? '↑' : '↓'} {Math.abs(change24h).toFixed(2)}%
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default CoinList;



