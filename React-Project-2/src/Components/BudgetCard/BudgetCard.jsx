import { RiWalletLine, RiAlertLine } from 'react-icons/ri';
import { formatCurrency } from '../../utils/currencyFormatter';
import './BudgetCard.css';

export default function BudgetCard({ totalSpent, remaining, percentUsed, monthlyBudget, isOverBudget }) {
  const barColor = percentUsed > 90 ? '#f43f5e' : percentUsed > 70 ? '#f59e0b' : '#10b981';

  return (
    <div className={`budget-card ${isOverBudget ? 'over-budget' : ''}`}>
      <div className="budget-card-header">
        <div className="budget-icon">
          {isOverBudget ? <RiAlertLine /> : <RiWalletLine />}
        </div>
        <div>
          <p className="budget-label">Monthly Budget</p>
          <p className="budget-total">{formatCurrency(monthlyBudget)}</p>
        </div>
      </div>

      <div className="budget-progress-wrap">
        <div className="budget-progress-bar-bg">
          <div
            className="budget-progress-bar-fill"
            style={{ width: `${percentUsed}%`, background: barColor }}
          />
        </div>
        <div className="budget-progress-meta">
          <span style={{ color: barColor }}>{percentUsed}% used</span>
          <span>{formatCurrency(Math.abs(remaining))} {isOverBudget ? 'over!' : 'left'}</span>
        </div>
      </div>

      <div className="budget-stats">
        <div className="budget-stat">
          <span className="budget-stat-label">Spent</span>
          <span className="budget-stat-value expense">{formatCurrency(totalSpent)}</span>
        </div>
        <div className="budget-stat-divider" />
        <div className="budget-stat">
          <span className="budget-stat-label">Remaining</span>
          <span className={`budget-stat-value ${isOverBudget ? 'expense' : 'income'}`}>
            {isOverBudget ? '−' : ''}{formatCurrency(Math.abs(remaining))}
          </span>
        </div>
      </div>
    </div>
  );
}
