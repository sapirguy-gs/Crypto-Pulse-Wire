import './Favorites.css';

function Favorites({ favorites, onCoinSelect, onRemoveFavorite }) {
  if (favorites.length === 0) {
    return (
      <div className="favorites-empty">
        <h2>Your Favorites</h2>
        <p>You haven't added any coins to your favorites yet.</p>
        <p className="hint">Click the star icon on any coin to add it to your favorites!</p>
      </div>
    );
  }

  return (
    <div className="favorites">
      <h2>Your Favorites ({favorites.length})</h2>
      <div className="coin-grid">
        {favorites.map((coin) => (
          <div
            key={coin.id}
            className="coin-card favorite-card"
            onClick={() => onCoinSelect(coin.id)}
          >
            <button
              className="remove-favorite-btn"
              onClick={(e) => {
                e.stopPropagation();
                onRemoveFavorite(coin.id);
              }}
              title="Remove from favorites"
            >
              ✕
            </button>
            {coin.image && <img src={coin.image} alt={coin.name} />}
            <h3>{coin.name}</h3>
            <p className="symbol">{coin.symbol}</p>
            <div className="favorite-badge">⭐ Favorited</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Favorites;



