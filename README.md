# Crypto Pulse Wire

A full-stack web application for tracking live cryptocurrency prices and latest crypto news.

## Features

- 📊 **Live Cryptocurrency Prices** - View real-time prices for popular cryptocurrencies
- 📰 **Latest Crypto News** - Stay updated with the latest news from CryptoPanic
- 🔍 **Coin Search** - Search for any cryptocurrency by name or symbol
- ⭐ **Favorites** - Save your favorite coins to a watchlist (stored in localStorage)
- 📈 **Detailed Coin Information** - View comprehensive details for any coin including market data and related news
- 🎨 **Clean UI** - Modern, responsive design with smooth animations

## Tech Stack

### Backend
- Node.js + Express
- CoinGecko API (for cryptocurrency prices)
- CryptoPanic API (for crypto news)

### Frontend
- React 18
- Vite
- Modern CSS with responsive design

## Project Structure

```
CryptoPulseWire/
├── backend/
│   ├── routes/
│   │   ├── prices.js
│   │   └── news.js
│   ├── pricesClient.js
│   ├── newsClient.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── CoinList.jsx
│   │   │   ├── CoinDetails.jsx
│   │   │   ├── NewsFeed.jsx
│   │   │   ├── SearchBar.jsx
│   │   │   └── Favorites.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   └── package.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the `backend` directory:
```bash
cp env.example .env
```

4. (Optional) Add API keys to `.env`. See [How to Get API Keys](#how-to-get-api-keys) section below for detailed instructions.

5. Start the backend server:
```bash
npm start
```

The backend will run on `http://localhost:4000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173` and should automatically open in your browser.

## API Endpoints

### Prices
- `GET /api/prices/popular` - Get popular cryptocurrencies
- `GET /api/prices?ids=bitcoin,ethereum` - Get prices for specific coins
- `GET /api/prices/:coinId` - Get detailed information for a specific coin
- `GET /api/prices/search/:query` - Search for coins

### News
- `GET /api/news?limit=20` - Get latest crypto news
- `GET /api/news?currency=BTC&limit=10` - Get news filtered by currency

## Usage

1. **View Prices**: Click on the "Prices" tab to see popular cryptocurrencies
2. **Search Coins**: Use the search bar to find any cryptocurrency
3. **View Details**: Click on any coin card to see detailed information
4. **Add Favorites**: Click the star icon on any coin to add it to your favorites
5. **View News**: Click on the "News" tab to see the latest crypto news
6. **Manage Favorites**: Click on the "Favorites" tab to view and manage your saved coins

## How to Get API Keys

### CoinGecko API Key (Optional but Recommended)

**Why get it?** CoinGecko's free tier works without an API key but has strict rate limits (30-50 calls/minute). With an API key, you get higher rate limits and better reliability.

**Steps to get CoinGecko API Key:**

1. Visit [CoinGecko API Portal](https://www.coingecko.com/en/api/pricing)
2. Click on "Get Your API Key" or sign up/login
3. Choose the **Demo** plan (free tier)
4. Fill out the form with your details
5. Verify your email if required
6. Once logged in, navigate to your API dashboard
7. Copy your API key
8. Add it to your `.env` file:
   ```
   COINGECKO_API_KEY=your_api_key_here
   ```

**Note:** The Demo plan is free and provides better rate limits than using the API without a key.

### CryptoPanic API Key (Optional)

**Why get it?** Without an API key, the app uses fallback news. With an API key, you get real-time crypto news from CryptoPanic.

**Steps to get CryptoPanic API Key:**

1. Visit [CryptoPanic API Documentation](https://cryptopanic.com/developers/api/)
2. Click on "Get API Key" or sign up/login
3. Create a free account (if you don't have one)
4. After logging in, go to your dashboard
5. Navigate to the API section
6. Generate or copy your API key
7. Add it to your `.env` file:
   ```
   CRYPTOPANIC_API_KEY=your_api_key_here
   ```

**Note:** CryptoPanic offers a free tier with limited requests. For production use, consider their paid plans.

### Example `.env` file:

```env
# CoinGecko API Key (optional - improves rate limits)
COINGECKO_API_KEY=your_coingecko_key_here

# CryptoPanic API Key (optional - enables real news feed)
CRYPTOPANIC_API_KEY=your_cryptopanic_key_here
```

### Running Without API Keys

**Good news!** The app works without any API keys:
- **CoinGecko**: Works without a key but with rate limits (30-50 calls/minute)
- **CryptoPanic**: Falls back to sample news if no key is provided

You can start using the app immediately and add API keys later for better performance and real news.

## Notes

- CoinGecko free tier has rate limits (30-50 calls/minute). An API key can help increase limits.
- CryptoPanic requires an API key for real news. Without it, the app shows fallback news.
- Favorites are stored in browser localStorage and persist across sessions.
- Prices refresh automatically every 30 seconds.
- News refreshes automatically every minute.

## License

ISC


