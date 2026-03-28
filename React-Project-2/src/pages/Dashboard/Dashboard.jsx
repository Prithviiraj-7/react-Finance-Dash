import { motion } from 'framer-motion';
import { RiArrowUpLine, RiArrowDownLine, RiScales3Line, RiFireLine, RiExchangeDollarLine, RiAddCircleLine } from 'react-icons/ri';
import { Link } from 'react-router-dom';
import { useTransactions } from '../../hooks/useTransactions';
import { useBudget } from '../../hooks/useBudget';
import { useCurrency } from '../../hooks/useCurrency';
import BudgetCard from '../../components/BudgetCard/BudgetCard';
import SpendingPieChart from '../../components/Charts/SpendingPieChart';
import MonthlyTrendLine from '../../components/Charts/MonthlyTrendLine';
import IncomeExpenseBar from '../../components/Charts/IncomeExpenseBar';
import TransactionCard from '../../components/TransactionCard/TransactionCard';
import { formatCurrency } from '../../utils/currencyFormatter';
import { useFinance } from '../../context/FinanceContext';
import { toast } from 'react-toastify';
import './Dashboard.css';

const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

const staggerContainer = {
  animate: { transition: { staggerChildren: 0.08 } },
};

const staggerItem = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

export default function Dashboard() {
  const { analytics } = useTransactions();
  const budget = useBudget();
  const { rates, loading: currLoading } = useCurrency('INR');
  const { transactions, deleteTransaction } = useFinance();

  const recentTransactions = transactions.slice(0, 5);

  const handleDelete = (id) => {
    deleteTransaction(id);
    toast.success('Transaction deleted');
  };

  const usdRate = rates?.USD;
  const eurRate = rates?.EUR;

  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Your financial overview at a glance</p>
        </div>
        <Link to="/transactions/new" className="btn btn-primary" id="dashboard-add-btn">
          <RiAddCircleLine /> Add Transaction
        </Link>
      </div>

      {/* KPI Cards */}
      <motion.div className="grid-4 mb-2" variants={staggerContainer} initial="initial" animate="animate">
        <motion.div variants={staggerItem} className="stat-card green">
          <div className="stat-icon" style={{ background: 'rgba(16,185,129,0.15)', color: '#10b981' }}>
            <RiArrowUpLine />
          </div>
          <p className="stat-label">Total Income</p>
          <p className="stat-value" style={{ color: '#10b981' }}>{formatCurrency(analytics.totalIncome)}</p>
        </motion.div>

        <motion.div variants={staggerItem} className="stat-card red">
          <div className="stat-icon" style={{ background: 'rgba(244,63,94,0.15)', color: '#f43f5e' }}>
            <RiArrowDownLine />
          </div>
          <p className="stat-label">Total Expenses</p>
          <p className="stat-value" style={{ color: '#f43f5e' }}>{formatCurrency(analytics.totalExpense)}</p>
        </motion.div>

        <motion.div variants={staggerItem} className="stat-card blue">
          <div className="stat-icon" style={{ background: 'rgba(59,130,246,0.15)', color: '#3b82f6' }}>
            <RiScales3Line />
          </div>
          <p className="stat-label">Net Balance</p>
          <p className="stat-value" style={{ color: analytics.netBalance >= 0 ? '#10b981' : '#f43f5e' }}>
            {formatCurrency(analytics.netBalance)}
          </p>
        </motion.div>

        <motion.div variants={staggerItem} className="stat-card amber">
          <div className="stat-icon" style={{ background: 'rgba(245,158,11,0.15)', color: '#f59e0b' }}>
            <RiFireLine />
          </div>
          <p className="stat-label">Top Category</p>
          <p className="stat-value" style={{ fontSize: '1.3rem' }}>{analytics.topCategory}</p>
        </motion.div>
      </motion.div>

      <div className="dashboard-grid">
        {/* Left column */}
        <div className="dashboard-left">
          {/* Budget */}
          <BudgetCard
            totalSpent={budget.totalSpent}
            remaining={budget.remaining}
            percentUsed={budget.percentUsed}
            monthlyBudget={budget.monthlyBudget}
            isOverBudget={budget.isOverBudget}
          />

          {/* Currency Widget */}
          <div className="card currency-card">
            <div className="flex-between mb-1">
              <h3 className="card-section-title"><RiExchangeDollarLine /> Live Rates (INR)</h3>
              {currLoading && <span className="loading-dot" />}
            </div>
            {currLoading ? (
              <div className="currency-skeleton">
                <div className="skeleton" style={{ height: 32, borderRadius: 8, marginBottom: 8 }} />
                <div className="skeleton" style={{ height: 32, borderRadius: 8 }} />
              </div>
            ) : (
              <div className="currency-rates">
                <div className="currency-rate-row">
                  <span>🇺🇸 USD</span>
                  <span>1 INR = {usdRate?.toFixed(4)} USD</span>
                </div>
                <div className="currency-rate-row">
                  <span>🇪🇺 EUR</span>
                  <span>1 INR = {eurRate?.toFixed(4)} EUR</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right column */}
        <div className="dashboard-right">
          {/* Pie Chart */}
          <div className="card">
            <h3 className="card-section-title mb-1">Spending by Category</h3>
            <SpendingPieChart data={analytics.byCategory} />
          </div>

          {/* Monthly Trend */}
          <div className="card">
            <h3 className="card-section-title mb-1">Monthly Trend</h3>
            <MonthlyTrendLine data={analytics.monthlyTrend} />
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="card mt-2">
        <div className="flex-between mb-1">
          <h3 className="card-section-title">Recent Transactions</h3>
          <Link to="/transactions" className="btn btn-secondary btn-sm">View All</Link>
        </div>
        {recentTransactions.length === 0 ? (
          <div className="empty-state">
            <span className="empty-state-icon">💸</span>
            <h3>No transactions yet</h3>
            <p>Add your first transaction to get started</p>
          </div>
        ) : (
          <div className="txn-list">
            {recentTransactions.map((t) => (
              <TransactionCard
                key={t.id}
                transaction={t}
                onEdit={() => {}}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
