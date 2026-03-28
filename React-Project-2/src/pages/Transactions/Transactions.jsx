import { useState, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { RiAddCircleLine } from 'react-icons/ri';
import { useTransactions } from '../../hooks/useTransactions';
import { useDebounce } from '../../hooks/useDebounce';
import TransactionCard from '../../components/TransactionCard/TransactionCard';
import SearchBar from '../../components/SearchBar/SearchBar';
import Filters from '../../components/Filters/Filters';
import EditTransactionModal from '../../components/EditTransactionModal/EditTransactionModal';
import './Transactions.css';

const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

const DEFAULT_FILTERS = {
  category: 'All',
  type: 'All',
  sort: 'date-desc',
  dateFrom: '',
  dateTo: '',
};

export default function Transactions() {
  const { transactions, deleteTransaction, analytics } = useTransactions();
  const [rawSearch, setRawSearch] = useState('');
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [editingTxn, setEditingTxn] = useState(null);
  const search = useDebounce(rawSearch, 300);

  const filtered = useMemo(() => {
    let result = [...transactions];

    // Search
    if (search) {
      const lower = search.toLowerCase();
      result = result.filter(
        (t) => t.title.toLowerCase().includes(lower) || (t.notes && t.notes.toLowerCase().includes(lower))
      );
    }

    // Category
    if (filters.category !== 'All') {
      result = result.filter((t) => t.category === filters.category);
    }

    // Type
    if (filters.type !== 'All') {
      result = result.filter((t) => t.type === filters.type);
    }

    // Date range
    if (filters.dateFrom) {
      result = result.filter((t) => t.date >= filters.dateFrom);
    }
    if (filters.dateTo) {
      result = result.filter((t) => t.date <= filters.dateTo);
    }

    // Sort
    result.sort((a, b) => {
      switch (filters.sort) {
        case 'date-desc': return new Date(b.date) - new Date(a.date);
        case 'date-asc': return new Date(a.date) - new Date(b.date);
        case 'amount-desc': return b.amount - a.amount;
        case 'amount-asc': return a.amount - b.amount;
        case 'category-asc': return a.category.localeCompare(b.category);
        default: return 0;
      }
    });

    return result;
  }, [transactions, search, filters]);

  const handleDelete = (id) => {
    deleteTransaction(id);
    toast.success('Transaction deleted');
  };

  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate">
      <div className="page-header">
        <div>
          <h1 className="page-title">Transactions</h1>
          <p className="page-subtitle">{transactions.length} total · {filtered.length} shown</p>
        </div>
        <Link to="/transactions/new" className="btn btn-primary" id="txn-add-btn">
          <RiAddCircleLine /> Add New
        </Link>
      </div>

      {/* Toolbar */}
      <div className="txn-toolbar">
        <div className="txn-search">
          <SearchBar value={rawSearch} onChange={setRawSearch} />
        </div>
        <Filters filters={filters} onChange={setFilters} />
      </div>

      {/* Summary row */}
      <div className="txn-summary-row">
        <div className="txn-summary-item income">
          <span>Total Income</span>
          <strong>+₹{analytics.totalIncome.toLocaleString('en-IN')}</strong>
        </div>
        <div className="txn-summary-item expense">
          <span>Total Expenses</span>
          <strong>−₹{analytics.totalExpense.toLocaleString('en-IN')}</strong>
        </div>
        <div className="txn-summary-item balance">
          <span>Net Balance</span>
          <strong style={{ color: analytics.netBalance >= 0 ? 'var(--accent-green)' : 'var(--accent-red)' }}>
            ₹{analytics.netBalance.toLocaleString('en-IN')}
          </strong>
        </div>
      </div>

      {/* Transaction list */}
      <div className="txn-list-wrap">
        {filtered.length === 0 ? (
          <div className="empty-state">
            <span className="empty-state-icon">🔍</span>
            <h3>No results found</h3>
            <p>Try adjusting your search or filters</p>
          </div>
        ) : (
          <AnimatePresence mode="popLayout">
            {filtered.map((t) => (
              <TransactionCard
                key={t.id}
                transaction={t}
                onEdit={(txn) => setEditingTxn(txn)}
                onDelete={handleDelete}
              />
            ))}
          </AnimatePresence>
        )}
      </div>

      {/* Edit Modal */}
      {editingTxn && (
        <EditTransactionModal
          transaction={editingTxn}
          onClose={() => setEditingTxn(null)}
        />
      )}
    </motion.div>
  );
}
