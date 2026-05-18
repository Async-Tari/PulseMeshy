import express from 'express';
import { createServer } from 'http';
import { WebSocketServer } from 'ws';
import { PrismaClient } from '@prisma/client';
import { createClient } from 'redis';
import transactionRoutes from './routes/transactions';
import peerRoutes from './routes/peers';
import syncRoutes from './routes/sync';

const app = express();
const httpServer = createServer(app);
const wss = new WebSocketServer({ server: httpServer });
const prisma = new PrismaClient();
const redis = createClient({ url: process.env.REDIS_URL });

const PORT = process.env.PORT || 3001;

// Middleware
app.use(express.json());
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  next();
});

// Routes
app.use('/transactions', transactionRoutes(prisma));
app.use('/peers', peerRoutes(prisma));
app.use('/sync', syncRoutes(prisma, redis));

// WebSocket
wss.on('connection', (ws) => {
  console.log('Client connected');
  ws.on('close', () => console.log('Client disconnected'));
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

httpServer.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
