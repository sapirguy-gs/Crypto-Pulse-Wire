import './NewsFeed.css';

function NewsFeed({ news }) {
  if (!news || news.length === 0) {
    return (
      <div className="loading">
        <p>Loading news...</p>
      </div>
    );
  }

  return (
    <div className="news-feed">
      <h2>Latest Crypto News</h2>
      <div className="news-grid">
        {news.map((item) => (
          <a
            key={item.id}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="news-card"
          >
            <div className="news-header">
              <h3>{item.title}</h3>
              {item.votes > 0 && (
                <span className="votes">👍 {item.votes}</span>
              )}
            </div>
            <div className="news-footer">
              <span className="source">{item.source}</span>
              <span className="date">
                {new Date(item.published_at || item.created_at).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric'
                })}
              </span>
            </div>
            {item.currencies && item.currencies.length > 0 && (
              <div className="currencies">
                {item.currencies.map((curr, idx) => (
                  <span key={idx} className="currency-tag">
                    {curr.code || curr}
                  </span>
                ))}
              </div>
            )}
          </a>
        ))}
      </div>
    </div>
  );
}

export default NewsFeed;



