import { Router } from 'express';
import { PrismaClient } from '@prisma/client';

export default function peerRoutes(prisma: PrismaClient) {
  const router = Router();

  router.get('/', async (req, res) => {
    try {
      const peers = await prisma.meshPeer.findMany({
        where: { isOnline: true },
      });
      res.json(peers);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch peers' });
    }
  });

  router.post('/', async (req, res) => {
    try {
      const { publicKey } = req.body;
      const peer = await prisma.meshPeer.upsert({
        where: { publicKey },
        update: { lastSeen: new Date(), isOnline: true },
        create: { publicKey, isOnline: true },
      });
      res.status(201).json(peer);
    } catch (error) {
      res.status(400).json({ error: 'Failed to register peer' });
    }
  });

  return router;
}
