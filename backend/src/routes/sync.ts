import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { RedisClientType } from 'redis';

export default function syncRoutes(prisma: PrismaClient, redis: RedisClientType) {
  const router = Router();

  router.get('/status', async (req, res) => {
    try {
      const pendingCount = await prisma.transaction.count({
        where: { status: 'pending' },
      });
      res.json({
        isSyncing: false,
        pendingTransactions: pendingCount,
        lastSyncTime: new Date(),
      });
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch sync status' });
    }
  });

  router.post('/reconcile', async (req, res) => {
    try {
      const transactions = await prisma.transaction.findMany({
        where: { status: 'pending' },
      });
      res.json({ reconciled: transactions.length });
    } catch (error) {
      res.status(500).json({ error: 'Failed to reconcile' });
    }
  });

  return router;
}
