// App bootstrapping
import express from 'express';
import Api from '@routes/api/api.ts';

const app = express();

// API endpoints
app.use('/api', Api);

export default app;
