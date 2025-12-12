import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import pricesRouter from './routes/prices.js';
import newsRouter from './routes/news.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

// Routes
app.use('/api/prices', pricesRouter);
app.use('/api/news', newsRouter);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Crypto Pulse Wire API is running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`🚀 Crypto Pulse Wire API server running on http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
});



