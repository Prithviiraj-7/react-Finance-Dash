import { motion } from 'framer-motion';
import { useTransactions } from '../../hooks/useTransactions';
import SpendingPieChart from '../../components/Charts/SpendingPieChart';
import MonthlyTrendLine from '../../components/Charts/MonthlyTrendLine';
import IncomeExpenseBar from '../../components/Charts/IncomeExpenseBar';
import { formatCurrency } from '../../utils/currencyFormatter';
import './Analytics.css';

const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

const CATEGORY_COLORS = {
  Food: '#f59e0b', Travel: '#3b82f6', Rent: '#8b5cf6', Shopping: '#ec4899',
  Entertainment: '#06b6d4', Health: '#10b981', Utilities: '#f97316', Subscriptions: '#a855f7',
};

export default function Analytics() {
  const { analytics } = useTransactions();

  const savingsRate = analytics.totalIncome > 0
    ? (((analytics.totalIncome - analytics.totalExpense) / analytics.totalIncome) * 100).toFixed(1)
    : 0;

  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate">
      <div className="page-header">
        <div>
          <h1 className="page-title">Analytics</h1>
          <p className="page-subtitle">Deep insights into your financial behavior</p>
        </div>
      </div>

      {/* KPI row */}
      <div className="analytics-kpi-row">
        {[
          { label: 'Total Income', value: formatCurrency(analytics.totalIncome), color: 'var(--accent-green)', icon: '↑' },
          { label: 'Total Expenses', value: formatCurrency(analytics.totalExpense), color: 'var(--accent-red)', icon: '↓' },
          { label: 'Net Balance', value: formatCurrency(analytics.netBalance), color: analytics.netBalance >= 0 ? 'var(--accent-green)' : 'var(--accent-red)', icon: '⚖' },
          { label: 'Savings Rate', value: `${savingsRate}%`, color: 'var(--accent-blue)', icon: '💰' },
        ].map(({ label, value, color, icon }) => (
          <div key={label} className="analytics-kpi stat-card">
            <div className="analytics-kpi-icon" style={{ color }}>{icon}</div>
            <p className="stat-label">{label}</p>
            <p className="stat-value" style={{ color, fontSize: '1.5rem' }}>{value}</p>
          </div>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="analytics-row">
        <div className="card analytics-chart-card">
          <h3 className="analytics-chart-title">💰 Spending by Category</h3>
          <p className="analytics-chart-sub">Where your money is going</p>
          <SpendingPieChart data={analytics.byCategory} />
        </div>

        <div className="card analytics-chart-card">
          <h3 className="analytics-chart-title">📈 Monthly Trend</h3>
          <p className="analytics-chart-sub">Income vs expenses over last 6 months</p>
          <MonthlyTrendLine data={analytics.monthlyTrend} />
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="card analytics-wide-card">
        <h3 className="analytics-chart-title">📊 Income vs Expense Comparison</h3>
        <p className="analytics-chart-sub">Monthly side-by-side comparison</p>
        <IncomeExpenseBar data={analytics.monthlyTrend} />
      </div>

      {/* Category Table */}
      <div className="card">
        <h3 className="analytics-chart-title" style={{ marginBottom: '1rem' }}>📋 Category Breakdown</h3>
        {analytics.byCategory.length === 0 ? (
          <div className="empty-state">
            <span className="empty-state-icon">📊</span>
            <h3>No expense data</h3>
            <p>Add some expense transactions to see the category breakdown</p>
          </div>
        ) : (
          <div className="analytics-table">
            <div className="analytics-table-head">
              <span>Category</span>
              <span>Amount Spent</span>
              <span>% of Total</span>
            </div>
            {analytics.byCategory.map(({ name, value }) => {
              const pct = analytics.totalExpense > 0
                ? ((value / analytics.totalExpense) * 100).toFixed(1)
                : 0;
              const color = CATEGORY_COLORS[name] || '#94a3b8';
              return (
                <div key={name} className="analytics-table-row">
                  <span>
                    <span className="analytics-cat-dot" style={{ background: color }} />
                    {name}
                  </span>
                  <span style={{ color, fontWeight: 700 }}>{formatCurrency(value)}</span>
                  <span>{pct}%</span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </motion.div>
  );
}
