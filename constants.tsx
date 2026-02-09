
import React from 'react';
import { PartMaster, Transaction, ActionType, TransactionStatus } from './types';

export const INITIAL_PARTS: PartMaster[] = [
  {
    part_id: "P10",
    part_name: "M6 Steel Bolt",
    compartment: "Level 1",
    min_stock_level: 10
  },
  {
    part_id: "P20",
    part_name: "Hydraulic Seal",
    compartment: "Level 2",
    min_stock_level: 5
  },
  {
    part_id: "P30",
    part_name: "Copper Washer",
    compartment: "Level 1",
    min_stock_level: 50
  },
  {
    part_id: "P40",
    part_name: "Thermal Paste",
    compartment: "Shelf A-4",
    min_stock_level: 2
  }
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    transaction_id: "TXN-001",
    timestamp: "2026-02-09T10:00:00Z",
    part_id: "P10",
    action: ActionType.INVENTORY_IN,
    quantity: 15,
    status: TransactionStatus.COMPLETED,
    notes: "New shipment arrival"
  },
  {
    transaction_id: "TXN-002",
    timestamp: "2026-02-09T14:30:00Z",
    part_id: "P10",
    action: ActionType.INVENTORY_OUT,
    quantity: 3,
    status: TransactionStatus.PENDING_SHELF_UPDATE,
    notes: "Assembly for Machine-A"
  },
  {
    transaction_id: "TXN-003",
    timestamp: "2026-02-10T09:15:00Z",
    part_id: "P30",
    action: ActionType.INVENTORY_IN,
    quantity: 100,
    status: TransactionStatus.COMPLETED,
    notes: "Restock from vendor"
  }
];
