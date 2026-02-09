
export enum ActionType {
  INVENTORY_IN = 'ADD',
  INVENTORY_OUT = 'REMOVE',
  ADJUSTMENT = 'ADJUST'
}

export enum TransactionStatus {
  COMPLETED = 'COMPLETED',
  PENDING_SHELF_UPDATE = 'PENDING_SHELF_UPDATE',
  CANCELLED = 'CANCELLED'
}

export interface PartMaster {
  part_id: string;
  part_name: string;
  compartment: string;
  min_stock_level: number;
}

export interface Transaction {
  transaction_id: string;
  timestamp: string;
  part_id: string;
  action: ActionType;
  quantity: number;
  status: TransactionStatus;
  notes: string;
}

export interface DashboardView {
  part_id: string;
  part_name: string;
  current_total_qty: number;
  last_updated: string;
  location: string;
  status_alert: 'Healthy' | 'Low Stock' | 'Critical';
}

export interface InventoryState {
  parts: PartMaster[];
  transactions: Transaction[];
}
