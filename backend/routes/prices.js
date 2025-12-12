import express from 'express';
import { getPrices, getCoinDetails, searchCoins, getPopularCoins } from '../pricesClient.js';

const router = express.Router();

// Get prices for popular coins
router.get('/popular', async (req, res) => {
  try {
    const data = await getPopularCoins();
    res.json(data);
  } catch (error) {
    console.error('Error in /api/prices/popular:', error);
    res.status(500).json({ error: error.message || 'Failed to fetch popular coins' });
  }
});

// Get prices for specific coins
router.get('/', async (req, res) => {
  try {
    const { ids } = req.query;
    const coinIds = ids ? ids.split(',') : ['bitcoin', 'ethereum', 'binancecoin', 'cardano', 'solana'];
    const data = await getPrices(coinIds);
    res.json(data);
  } catch (error) {
    console.error('Error in /api/prices:', error);
    res.status(500).json({ error: error.message || 'Failed to fetch prices' });
  }
});

// Search for coins (must come before /:coinId to avoid route conflicts)
router.get('/search/:query', async (req, res) => {
  try {
    const { query } = req.params;
    const results = await searchCoins(query);
    res.json(results);
  } catch (error) {
    console.error('Error in /api/prices/search/:query:', error);
    res.status(500).json({ error: error.message || 'Failed to search coins' });
  }
});

// Get detailed info for a specific coin (must come last to avoid route conflicts)
router.get('/:coinId', async (req, res) => {
  try {
    const { coinId } = req.params;
    console.log('Fetching details for coin:', coinId); // Debug log
    const data = await getCoinDetails(coinId);
    console.log('Coin details received from API:', data?.id, data?.name); // Debug log
    res.json(data);
  } catch (error) {
    console.error('Error in /api/prices/:coinId:', error);
    if (error.message === 'Coin not found') {
      res.status(404).json({ error: 'Coin not found' });
    } else {
      res.status(500).json({ error: error.message || 'Failed to fetch coin details' });
    }
  }
});

export default router;


