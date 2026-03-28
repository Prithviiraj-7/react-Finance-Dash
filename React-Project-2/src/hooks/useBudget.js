import { useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';

export function useBudget() {
  const { transactions, budget, setBudget } = useFinance();

  const stats = useMemo(() => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    const monthExpenses = transactions.filter((t) => {
      const d = new Date(t.date);
      return t.type === 'expense' && d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    });

    const totalSpent = monthExpenses.reduce((sum, t) => sum + t.amount, 0);
    const remaining = budget.monthlyBudget - totalSpent;
    const percentUsed = budget.monthlyBudget > 0
      ? Math.min((totalSpent / budget.monthlyBudget) * 100, 100)
      : 0;

    // Per-category spending this month
    const categorySpend = {};
    monthExpenses.forEach((t) => {
      categorySpend[t.category] = (categorySpend[t.category] || 0) + t.amount;
    });

    return {
      totalSpent,
      remaining,
      percentUsed: Math.round(percentUsed * 10) / 10,
      isOverBudget: remaining < 0,
      categorySpend,
      monthlyBudget: budget.monthlyBudget,
    };
  }, [transactions, budget]);

  return { ...stats, setBudget };
}
