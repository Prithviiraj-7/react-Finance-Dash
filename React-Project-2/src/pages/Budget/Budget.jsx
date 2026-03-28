import { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { RiSaveLine, RiAddLine } from 'react-icons/ri';
import { useBudget } from '../../hooks/useBudget';
import { useTransactions } from '../../hooks/useTransactions';
import BudgetCard from '../../components/BudgetCard/BudgetCard';
import { formatCurrency } from '../../utils/currencyFormatter';
import './Budget.css';

const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

const CATEGORY_EMOJIS = {
  Food: '🍔', Travel: '🚗', Rent: '🏠', Shopping: '🛍️',
  Entertainment: '🎬', Health: '💊', Utilities: '⚡', Subscriptions: '📺',
};

const CATEGORY_COLORS = {
  Food: '#f59e0b', Travel: '#3b82f6', Rent: '#8b5cf6', Shopping: '#ec4899',
  Entertainment: '#06b6d4', Health: '#10b981', Utilities: '#f97316', Subscriptions: '#a855f7',
};

export default function Budget() {
  const budget = useBudget();
  const { analytics } = useTransactions();
  const [inputBudget, setInputBudget] = useState(budget.monthlyBudget);

  const handleSave = () => {
    if (!inputBudget || inputBudget <= 0) {
      toast.error('Please enter a valid budget amount');
      return;
    }
    budget.setBudget(inputBudget);
    toast.success('Budget updated successfully!');
  };

  const categoryEntries = Object.entries(budget.categorySpend).sort((a, b) => b[1] - a[1]);

  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate">
      <div className="page-header">
        <div>
          <h1 className="page-title">Budget Tracking</h1>
          <p className="page-subtitle">Set your limits and track monthly spending</p>
        </div>
      </div>

      <div className="budget-page-grid">
        {/* Left: Controls + BudgetCard */}
        <div className="budget-page-left">
          {/* Set Budget */}
          <div className="card">
            <h3 className="section-title">Set Monthly Budget</h3>
            <div className="budget-input-row">
              <div style={{ position: 'relative', flex: 1 }}>
                <span className="rupee-prefix">₹</span>
                <input
                  id="budget-input"
                  type="number"
                  className="form-input budget-input"
                  value={inputBudget}
                  onChange={(e) => setInputBudget(Number(e.target.value))}
                  placeholder="e.g. 50000"
                  style={{ paddingLeft: '2rem' }}
                />
              </div>
              <button className="btn btn-primary" onClick={handleSave} id="save-budget-btn">
                <RiSaveLine /> Save
              </button>
            </div>
          </div>

          {/* Budget Card */}
          <BudgetCard
            totalSpent={budget.totalSpent}
            remaining={budget.remaining}
            percentUsed={budget.percentUsed}
            monthlyBudget={budget.monthlyBudget}
            isOverBudget={budget.isOverBudget}
          />

          {/* Tips */}
          {budget.isOverBudget && (
            <div className="card over-budget-alert">
              <p>🚨 <strong>Over budget!</strong> You've exceeded your monthly limit by{' '}
                {formatCurrency(Math.abs(budget.remaining))}. Consider reducing non-essential spending.</p>
            </div>
          )}

          {budget.percentUsed > 70 && !budget.isOverBudget && (
            <div className="card warn-budget-alert">
              <p>⚠️ <strong>Heads up!</strong> You've used {budget.percentUsed}% of your budget.
                Only {formatCurrency(budget.remaining)} remaining.</p>
            </div>
          )}
        </div>

        {/* Right: Category breakdown */}
        <div className="budget-page-right">
          <div className="card">
            <h3 className="section-title">This Month's Spending by Category</h3>
            {categoryEntries.length === 0 ? (
              <div className="empty-state">
                <span className="empty-state-icon">📊</span>
                <h3>No expenses this month</h3>
                <p>Add transactions to see category breakdown</p>
              </div>
            ) : (
              <div className="category-breakdown-list">
                {categoryEntries.map(([cat, amount]) => {
                  const color = CATEGORY_COLORS[cat] || '#94a3b8';
                  const emoji = CATEGORY_EMOJIS[cat] || '💳';
                  const pct = budget.monthlyBudget > 0
                    ? Math.min((amount / budget.monthlyBudget) * 100, 100).toFixed(1)
                    : 0;
                  return (
                    <div key={cat} className="cat-breakdown-row">
                      <div className="cat-breakdown-header">
                        <div className="cat-breakdown-info">
                          <span className="cat-emoji">{emoji}</span>
                          <span className="cat-name">{cat}</span>
                        </div>
                        <div className="cat-breakdown-values">
                          <span className="cat-amount" style={{ color }}>{formatCurrency(amount)}</span>
                          <span className="cat-pct">{pct}% of budget</span>
                        </div>
                      </div>
                      <div className="progress-bar-wrap">
                        <div
                          className="progress-bar-fill"
                          style={{ width: `${pct}%`, background: color }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Top spending stats */}
          <div className="card">
            <h3 className="section-title">Overall Stats</h3>
            <div className="overall-stats">
              <div className="overall-stat-row">
                <span>Total Income (all time)</span>
                <strong style={{ color: 'var(--accent-green)' }}>{formatCurrency(analytics.totalIncome)}</strong>
              </div>
              <div className="overall-stat-row">
                <span>Total Expenses (all time)</span>
                <strong style={{ color: 'var(--accent-red)' }}>{formatCurrency(analytics.totalExpense)}</strong>
              </div>
              <div className="overall-stat-row">
                <span>Net Savings (all time)</span>
                <strong style={{ color: analytics.netBalance >= 0 ? 'var(--accent-green)' : 'var(--accent-red)' }}>
                  {formatCurrency(analytics.netBalance)}
                </strong>
              </div>
              <div className="overall-stat-row">
                <span>Top Spending Category</span>
                <strong>{analytics.topCategory}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
