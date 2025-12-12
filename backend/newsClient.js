import fetch from 'node-fetch';
import dotenv from 'dotenv';

dotenv.config();

const CRYPTOPANIC_API_KEY = process.env.CRYPTOPANIC_API_KEY;
const COINGECKO_API_KEY = process.env.COINGECKO_API_KEY;
const CRYPTOPANIC_BASE_URL = 'https://cryptopanic.com/api/v1';
const COINGECKO_BASE_URL = 'https://api.coingecko.com/api/v3';

/**
 * Fetches latest crypto news
 * @param {number} limit - Number of news items to fetch (default: 20)
 * @returns {Promise<Array>} Array of news items
 */
export async function getLatestNews(limit = 20) {
  try {
    // Try CryptoPanic first if API key is available
    if (CRYPTOPANIC_API_KEY) {
      try {
        const params = new URLSearchParams();
        params.append('auth_token', CRYPTOPANIC_API_KEY);
        params.append('filter', 'hot');
        params.append('limit', limit.toString());
        
        const url = `${CRYPTOPANIC_BASE_URL}/posts/?${params.toString()}`;
        const response = await fetch(url);
        
        if (response.ok) {
          const data = await response.json();
          if (data.results && data.results.length > 0) {
            return data.results.map(item => ({
              id: item.id,
              title: item.title,
              url: item.url,
              source: item.source?.title || 'Unknown',
              published_at: item.published_at,
              created_at: item.created_at,
              votes: item.votes?.positive || 0,
              currencies: item.currencies || []
            }));
          }
        }
      } catch (cryptoPanicError) {
        console.warn('CryptoPanic API failed, trying alternative:', cryptoPanicError.message);
      }
    }

    // Fallback to CoinGecko news (using search/trending as proxy)
    // Note: CoinGecko doesn't have a direct news API, so we'll use a curated list
    return getFallbackNews(limit);
  } catch (error) {
    console.error('Error fetching news:', error);
    return getFallbackNews(limit);
  }
}

/**
 * Fetches news filtered by currency
 * @param {string} currency - Currency symbol (e.g., 'BTC', 'ETH')
 * @param {number} limit - Number of news items to fetch
 * @returns {Promise<Array>} Array of news items
 */
export async function getNewsByCurrency(currency, limit = 20) {
  try {
    // Try CryptoPanic first if API key is available
    if (CRYPTOPANIC_API_KEY) {
      try {
        const params = new URLSearchParams();
        params.append('auth_token', CRYPTOPANIC_API_KEY);
        params.append('filter', 'hot');
        params.append('currencies', currency);
        params.append('limit', limit.toString());
        
        const url = `${CRYPTOPANIC_BASE_URL}/posts/?${params.toString()}`;
        const response = await fetch(url);
        
        if (response.ok) {
          const data = await response.json();
          if (data.results && data.results.length > 0) {
            return data.results.map(item => ({
              id: item.id,
              title: item.title,
              url: item.url,
              source: item.source?.title || 'Unknown',
              published_at: item.published_at,
              created_at: item.created_at,
              votes: item.votes?.positive || 0,
              currencies: item.currencies || []
            }));
          }
        }
      } catch (cryptoPanicError) {
        console.warn('CryptoPanic API failed for currency filter, using general news:', cryptoPanicError.message);
      }
    }

    // Fallback to general news
    return getFallbackNews(limit);
  } catch (error) {
    console.error('Error fetching news by currency:', error);
    return getFallbackNews(limit);
  }
}

/**
 * Fallback news function when CryptoPanic API is unavailable
 * Returns sample news items to keep the app functional
 */
function getFallbackNews(limit = 20) {
  const newsSources = [
    {
      id: 'fallback-1',
      title: 'Cryptocurrency Market Update - Latest Trends and Analysis',
      url: 'https://cointelegraph.com',
      source: 'CoinTelegraph',
      published_at: new Date().toISOString(),
      created_at: new Date().toISOString(),
      votes: 0,
      currencies: []
    },
    {
      id: 'fallback-2',
      title: 'Latest Blockchain Developments and Innovations',
      url: 'https://coindesk.com',
      source: 'CoinDesk',
      published_at: new Date().toISOString(),
      created_at: new Date().toISOString(),
      votes: 0,
      currencies: []
    },
    {
      id: 'fallback-3',
      title: 'Crypto Market Analysis and Price Movements',
      url: 'https://decrypt.co',
      source: 'Decrypt',
      published_at: new Date().toISOString(),
      created_at: new Date().toISOString(),
      votes: 0,
      currencies: []
    },
    {
      id: 'fallback-4',
      title: 'DeFi and NFT Market Insights',
      url: 'https://theblock.co',
      source: 'The Block',
      published_at: new Date().toISOString(),
      created_at: new Date().toISOString(),
      votes: 0,
      currencies: []
    },
    {
      id: 'fallback-5',
      title: 'Regulatory Updates in Cryptocurrency Space',
      url: 'https://cointelegraph.com',
      source: 'CoinTelegraph',
      published_at: new Date().toISOString(),
      created_at: new Date().toISOString(),
      votes: 0,
      currencies: []
    }
  ];
  
  return newsSources.slice(0, limit);
}

