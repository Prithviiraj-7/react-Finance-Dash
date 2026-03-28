import { motion } from 'framer-motion';
import { RiDeleteBin6Line, RiEditLine, RiRepeatLine } from 'react-icons/ri';
import { formatCurrency, formatDate } from '../../utils/currencyFormatter';
import './TransactionCard.css';

const CATEGORY_COLORS = {
  Food: '#f59e0b',
  Travel: '#3b82f6',
  Rent: '#8b5cf6',
  Shopping: '#ec4899',
  Entertainment: '#06b6d4',
  Health: '#10b981',
  Utilities: '#f97316',
  Subscriptions: '#a855f7',
  Income: '#10b981',
};

const CATEGORY_EMOJIS = {
  Food: '🍔', Travel: '🚗', Rent: '🏠', Shopping: '🛍️',
  Entertainment: '🎬', Health: '💊', Utilities: '⚡', Subscriptions: '📺',
  Income: '💰',
};

export default function TransactionCard({ transaction, onEdit, onDelete }) {
  const { id, title, amount, category, type, date, notes, recurring } = transaction;
  const isExpense = type === 'expense';
  const color = CATEGORY_COLORS[category] || '#94a3b8';
  const emoji = CATEGORY_EMOJIS[category] || '💳';

  return (
    <motion.div
      className="txn-card"
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.2 }}
    >
      {/* Left: Category Icon */}
      <div
        className="txn-icon"
        style={{ background: `${color}18`, border: `1px solid ${color}33` }}
      >
        <span>{emoji}</span>
      </div>

      {/* Middle: Info */}
      <div className="txn-info">
        <div className="txn-title-row">
          <span className="txn-title">{title}</span>
          {recurring && (
            <span className="txn-recurring-badge">
              <RiRepeatLine /> Recurring
            </span>
          )}
        </div>
        <div className="txn-meta">
          <span className="txn-category" style={{ color }}>{category}</span>
          <span className="txn-dot">·</span>
          <span className="txn-date">{formatDate(date)}</span>
          {notes && (
            <>
              <span className="txn-dot">·</span>
              <span className="txn-notes">{notes}</span>
            </>
          )}
        </div>
      </div>

      {/* Right: Amount + Actions */}
      <div className="txn-right">
        <span className={`txn-amount ${isExpense ? 'expense' : 'income'}`}>
          {isExpense ? '−' : '+'}{formatCurrency(amount)}
        </span>
        <div className="txn-actions">
          <button
            className="txn-btn edit"
            onClick={() => onEdit(transaction)}
            title="Edit"
            id={`edit-${id}`}
          >
            <RiEditLine />
          </button>
          <button
            className="txn-btn delete"
            onClick={() => onDelete(id)}
            title="Delete"
            id={`delete-${id}`}
          >
            <RiDeleteBin6Line />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
