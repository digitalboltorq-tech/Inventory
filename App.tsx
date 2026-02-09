
import React, { useState, useMemo } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { InventoryList } from './components/InventoryList';
import { TransactionForm } from './components/TransactionForm';
import { TransactionHistory } from './components/TransactionHistory';
import { INITIAL_PARTS, INITIAL_TRANSACTIONS } from './constants';
import { PartMaster, Transaction, ActionType, TransactionStatus, DashboardView } from './types';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [parts, setParts] = useState<PartMaster[]>(INITIAL_PARTS);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);

  // Derived Dashboard View (Logic for Stock Aggregation)
  const dashboardData = useMemo((): DashboardView[] => {
    return parts.map(part => {
      const partTransactions = transactions.filter(t => t.part_id === part.part_id);
      
      const currentQty = partTransactions.reduce((acc, tx) => {
        if (tx.action === ActionType.INVENTORY_IN) return acc + tx.quantity;
        if (tx.action === ActionType.INVENTORY_OUT) return acc - tx.quantity;
        return acc; 
      }, 0);

      const latestTx = partTransactions.length > 0 
        ? partTransactions.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())[0]
        : null;

      let statusAlert: DashboardView['status_alert'] = 'Healthy';
      if (currentQty <= part.min_stock_level / 2) statusAlert = 'Critical';
      else if (currentQty <= part.min_stock_level) statusAlert = 'Low Stock';

      return {
        part_id: part.part_id,
        part_name: part.part_name,
        current_total_qty: Math.max(0, currentQty),
        last_updated: latestTx?.timestamp || new Date().toISOString(),
        location: part.compartment,
        status_alert: statusAlert
      };
    });
  }, [parts, transactions]);

  const handleNewTransaction = (txData: Omit<Transaction, 'transaction_id' | 'timestamp' | 'status'>) => {
    const newTx: Transaction = {
      ...txData,
      transaction_id: `TXN-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      timestamp: new Date().toISOString(),
      status: TransactionStatus.COMPLETED
    };
    setTransactions(prev => [...prev, newTx]);
  };

  const handleAddPart = (newPart: PartMaster) => {
    setParts(prev => [...prev, newPart]);
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {activeTab === 'dashboard' && (
        <Dashboard data={dashboardData} parts={parts} transactions={transactions} />
      )}

      {activeTab === 'inventory' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-slate-800">Operational Stock View</h3>
            <button 
              onClick={() => setActiveTab('transactions')}
              className="px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors"
            >
              Log Transaction
            </button>
          </div>
          <InventoryList data={dashboardData} />
        </div>
      )}

      {activeTab === 'transactions' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <TransactionForm 
              parts={parts} 
              onSubmit={handleNewTransaction} 
              onAddPart={handleAddPart}
            />
          </div>
          <div className="lg:col-span-2">
            <h3 className="text-xl font-bold text-slate-800 mb-4">Transaction History</h3>
            <TransactionHistory transactions={transactions} parts={parts} />
          </div>
        </div>
      )}
    </Layout>
  );
}

export default App;
