import { useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';

export function useTransactions() {
  const { transactions, addTransaction, deleteTransaction, updateTransaction } = useFinance();

  const analytics = useMemo(() => {
    const expenses = transactions.filter((t) => t.type === 'expense');
    const incomes = transactions.filter((t) => t.type === 'income');

    const totalExpense = expenses.reduce((sum, t) => sum + t.amount, 0);
    const totalIncome = incomes.reduce((sum, t) => sum + t.amount, 0);
    const netBalance = totalIncome - totalExpense;

    // Spending by category
    const categoryMap = {};
    expenses.forEach((t) => {
      categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
    });
    const byCategory = Object.entries(categoryMap)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);

    const topCategory = byCategory[0]?.name || 'N/A';

    // Monthly trend — last 6 months
    const now = new Date();
    const monthlyTrend = Array.from({ length: 6 }, (_, i) => {
      const d = new Date(now.getFullYear(), now.getMonth() - (5 - i), 1);
      const monthLabel = d.toLocaleString('default', { month: 'short' });
      const year = d.getFullYear();
      const month = d.getMonth();
      const monthExpense = expenses
        .filter((t) => {
          const td = new Date(t.date);
          return td.getFullYear() === year && td.getMonth() === month;
        })
        .reduce((sum, t) => sum + t.amount, 0);
      const monthIncome = incomes
        .filter((t) => {
          const td = new Date(t.date);
          return td.getFullYear() === year && td.getMonth() === month;
        })
        .reduce((sum, t) => sum + t.amount, 0);
      return { month: monthLabel, expense: monthExpense, income: monthIncome };
    });

    return { totalExpense, totalIncome, netBalance, byCategory, topCategory, monthlyTrend };
  }, [transactions]);

  return { transactions, addTransaction, deleteTransaction, updateTransaction, analytics };
}
