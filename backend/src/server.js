
require('dotenv').config();
const express = require('express');
const connectDatabase = require('./config/database');
const sessionRoutes = require('./routes/sessionRoutes.js');
const corsMiddleware = require('./middleware/cors.js');
const { errorHandler, notFound } = require('./middleware/errorHandler.js');

const app = express();
const PORT = process.env.PORT || 5000;


connectDatabase();


app.use(corsMiddleware);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


if (process.env.NODE_ENV === 'development') {
  app.use((req, res, next) => {
    console.log(`${req.method} ${req.path}`);
    next();
  });
}


app.get('/', (req, res) => {
  res.json({
    message: 'Live Sessions API Server',
    version: '1.0.0',
    status: 'Running',
    endpoints: {
      'POST /api/sessions/create': 'Create new session',
      'GET /api/sessions/:unique_id': 'Get session details',
      'POST /api/sessions/:unique_id/join': 'Join session',
      'GET /api/sessions': 'Get all active sessions',
      'PATCH /api/sessions/:unique_id/end': 'End session',
      'DELETE /api/sessions/:unique_id': 'Delete session',
      'GET /api/sessions/:unique_id/stats': 'Get session statistics',
      'GET /api/health': 'Health check'
    }
  });
});


app.use('/api/sessions', sessionRoutes);


app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString()
  });
});

app.use(notFound);
app.use(errorHandler);


app.listen(PORT, () => {
  console.log('='.repeat(50));
  console.log(` Server is running on port ${PORT}`);
  console.log(` API Base URL: http://localhost:${PORT}`);
  console.log(` Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log('='.repeat(50));
});

process.on('unhandledRejection', (err) => {
  console.error(' Unhandled Rejection:', err);
  process.exit(1);
});
