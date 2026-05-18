import Dexie, { Table } from 'dexie';
import { Transaction } from '@/types';

export class PulseMeshDB extends Dexie {
  transactions!: Table<Transaction>;

  constructor() {
    super('pulsemesh');
    this.version(1).stores({
      transactions: '++id, status, createdAt',
    });
  }
}

export const db = new PulseMeshDB();
