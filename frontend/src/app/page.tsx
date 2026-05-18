'use client';

import { useTransactionStore } from '@/store/transactionStore';

export default function Home() {
  const { transactions, syncStatus } = useTransactionStore();

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">PulseMesh Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-gray-600 text-sm font-semibold">Pending Transactions</h2>
            <p className="text-3xl font-bold mt-2">{syncStatus.pendingTransactions}</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-gray-600 text-sm font-semibold">Sync Status</h2>
            <p className="text-lg mt-2">
              {syncStatus.isSyncing ? (
                <span className="text-blue-600">Syncing...</span>
              ) : (
                <span className="text-green-600">Ready</span>
              )}
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-gray-600 text-sm font-semibold">Total Transactions</h2>
            <p className="text-3xl font-bold mt-2">{transactions.length}</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold mb-4">Recent Transactions</h2>
          {transactions.length === 0 ? (
            <p className="text-gray-500">No transactions yet</p>
          ) : (
            <div className="space-y-2">
              {transactions.map((tx) => (
                <div key={tx.id} className="flex justify-between items-center p-3 border rounded">
                  <span className="font-mono text-sm">{tx.id.slice(0, 8)}...</span>
                  <span className={`px-2 py-1 rounded text-xs font-semibold ${
                    tx.status === 'confirmed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {tx.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
