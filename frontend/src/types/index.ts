export interface Transaction {
  id: string;
  sourceAccount: string;
  operations: any[];
  status: 'pending' | 'queued' | 'relayed' | 'confirmed';
  createdAt: Date;
  syncedAt?: Date;
}

export interface MeshPeer {
  id: string;
  publicKey: string;
  lastSeen: Date;
  isOnline: boolean;
}

export interface SyncStatus {
  isSyncing: boolean;
  pendingTransactions: number;
  lastSyncTime?: Date;
  error?: string;
}
