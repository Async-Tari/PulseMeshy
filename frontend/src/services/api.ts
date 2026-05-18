const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export const api = {
  async getTransactions() {
    const res = await fetch(`${API_URL}/transactions`);
    return res.json();
  },

  async submitTransaction(tx: any) {
    const res = await fetch(`${API_URL}/transactions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(tx),
    });
    return res.json();
  },

  async getPeers() {
    const res = await fetch(`${API_URL}/peers`);
    return res.json();
  },

  async getSyncStatus() {
    const res = await fetch(`${API_URL}/sync/status`);
    return res.json();
  },
};
