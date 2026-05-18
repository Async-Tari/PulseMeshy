import { create } from 'zustand';
import { Transaction, SyncStatus } from '@/types';

interface TransactionStore {
  transactions: Transaction[];
  syncStatus: SyncStatus;
  addTransaction: (tx: Transaction) => void;
  updateTransaction: (id: string, tx: Partial<Transaction>) => void;
  setSyncStatus: (status: SyncStatus) => void;
}

export const useTransactionStore = create<TransactionStore>((set) => ({
  transactions: [],
  syncStatus: {
    isSyncing: false,
    pendingTransactions: 0,
  },
  addTransaction: (tx) =>
    set((state) => ({
      transactions: [...state.transactions, tx],
      syncStatus: {
        ...state.syncStatus,
        pendingTransactions: state.syncStatus.pendingTransactions + 1,
      },
    })),
  updateTransaction: (id, updates) =>
    set((state) => ({
      transactions: state.transactions.map((tx) =>
        tx.id === id ? { ...tx, ...updates } : tx
      ),
    })),
  setSyncStatus: (status) => set({ syncStatus: status }),
}));
