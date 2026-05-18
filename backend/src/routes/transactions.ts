import { Router } from 'express';
import { PrismaClient } from '@prisma/client';

export default function transactionRoutes(prisma: PrismaClient) {
  const router = Router();

  router.get('/', async (req, res) => {
    try {
      const transactions = await prisma.transaction.findMany({
        orderBy: { createdAt: 'desc' },
        take: 100,
      });
      res.json(transactions);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch transactions' });
    }
  });

  router.post('/', async (req, res) => {
    try {
      const { sourceAccount, operations } = req.body;
      const transaction = await prisma.transaction.create({
        data: {
          sourceAccount,
          operations,
          status: 'pending',
        },
      });
      res.status(201).json(transaction);
    } catch (error) {
      res.status(400).json({ error: 'Failed to create transaction' });
    }
  });

  router.get('/:id', async (req, res) => {
    try {
      const transaction = await prisma.transaction.findUnique({
        where: { id: req.params.id },
      });
      if (!transaction) {
        return res.status(404).json({ error: 'Transaction not found' });
      }
      res.json(transaction);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch transaction' });
    }
  });

  return router;
}
