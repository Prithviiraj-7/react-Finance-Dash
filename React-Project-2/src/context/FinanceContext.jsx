import { createContext, useContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const FinanceContext = createContext(null);

const SAMPLE_TRANSACTIONS = [
  { id: uuidv4(), title: 'Monthly Salary', amount: 75000, category: 'Income', type: 'income', date: '2026-03-01', notes: 'March salary credit', recurring: true },
  { id: uuidv4(), title: 'Netflix Subscription', amount: 649, category: 'Subscriptions', type: 'expense', date: '2026-03-02', notes: 'Monthly plan', recurring: true },
  { id: uuidv4(), title: 'Grocery Shopping', amount: 3200, category: 'Food', type: 'expense', date: '2026-03-04', notes: 'Weekly groceries from DMart', recurring: false },
  { id: uuidv4(), title: 'Gym Membership', amount: 1500, category: 'Health', type: 'expense', date: '2026-03-05', notes: 'Monthly gym fee', recurring: true },
  { id: uuidv4(), title: 'Metro Card Recharge', amount: 500, category: 'Travel', type: 'expense', date: '2026-03-06', notes: 'Monthly commute', recurring: false },
  { id: uuidv4(), title: 'Apartment Rent', amount: 18000, category: 'Rent', type: 'expense', date: '2026-03-07', notes: '1BHK rent paid', recurring: true },
  { id: uuidv4(), title: 'Online Course', amount: 2999, category: 'Shopping', type: 'expense', date: '2026-03-10', notes: 'Udemy course purchase', recurring: false },
  { id: uuidv4(), title: 'Freelance Project', amount: 15000, category: 'Income', type: 'income', date: '2026-03-12', notes: 'Logo design project', recurring: false },
  { id: uuidv4(), title: 'Movie Night', amount: 850, category: 'Entertainment', type: 'expense', date: '2026-03-14', notes: 'PVR tickets + popcorn', recurring: false },
  { id: uuidv4(), title: 'Electricity Bill', amount: 1100, category: 'Utilities', type: 'expense', date: '2026-03-15', notes: 'March electricity', recurring: true },
  { id: uuidv4(), title: 'Doctor Visit', amount: 600, category: 'Health', type: 'expense', date: '2026-03-18', notes: 'Checkup', recurring: false },
  { id: uuidv4(), title: 'Amazon Shopping', amount: 2400, category: 'Shopping', type: 'expense', date: '2026-03-20', notes: 'Earphones purchase', recurring: false },
];

export function FinanceProvider({ children }) {
  const [transactions, setTransactions] = useState(() => {
    try {
      const stored = localStorage.getItem('financeiq_transactions');
      return stored ? JSON.parse(stored) : SAMPLE_TRANSACTIONS;
    } catch {
      return SAMPLE_TRANSACTIONS;
    }
  });

  const [budget, setBudgetState] = useState(() => {
    try {
      const stored = localStorage.getItem('financeiq_budget');
      return stored ? JSON.parse(stored) : { monthlyBudget: 50000 };
    } catch {
      return { monthlyBudget: 50000 };
    }
  });

  // Persist transactions
  useEffect(() => {
    localStorage.setItem('financeiq_transactions', JSON.stringify(transactions));
  }, [transactions]);

  // Persist budget
  useEffect(() => {
    localStorage.setItem('financeiq_budget', JSON.stringify(budget));
  }, [budget]);

  const addTransaction = (txn) => {
    const newTxn = { ...txn, id: uuidv4() };
    setTransactions((prev) => [newTxn, ...prev]);
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const updateTransaction = (id, updatedData) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updatedData } : t))
    );
  };

  const setBudget = (amount) => {
    setBudgetState({ monthlyBudget: Number(amount) });
  };

  return (
    <FinanceContext.Provider
      value={{
        transactions,
        addTransaction,
        deleteTransaction,
        updateTransaction,
        budget,
        setBudget,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
}

export function useFinance() {
  const ctx = useContext(FinanceContext);
  if (!ctx) throw new Error('useFinance must be used inside FinanceProvider');
  return ctx;
}

export default FinanceContext;
