import express from 'express';
import { getLatestNews, getNewsByCurrency } from '../newsClient.js';

const router = express.Router();

// Get latest news
router.get('/', async (req, res) => {
  try {
    const { limit = 20, currency } = req.query;
    const limitNum = parseInt(limit, 10) || 20;
    
    let news;
    if (currency) {
      news = await getNewsByCurrency(currency, limitNum);
    } else {
      news = await getLatestNews(limitNum);
    }
    
    res.json(news);
  } catch (error) {
    console.error('Error in /api/news:', error);
    res.status(500).json({ error: error.message || 'Failed to fetch news' });
  }
});

export default router;



