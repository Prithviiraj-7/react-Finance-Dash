import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { RiAddLine, RiArrowLeftLine } from 'react-icons/ri';
import { useFinance } from '../../context/FinanceContext';
import './AddTransaction.css';

const CATEGORIES = ['Food', 'Travel', 'Rent', 'Shopping', 'Entertainment', 'Health', 'Utilities', 'Subscriptions'];

const schema = yup.object({
  title: yup.string().required('Title is required').min(2, 'Minimum 2 characters'),
  amount: yup.number().typeError('Enter a valid number').positive('Must be a positive amount').required('Amount is required'),
  category: yup.string().required('Category is required'),
  type: yup.string().oneOf(['income', 'expense'], 'Select a type').required('Type is required'),
  date: yup.string().required('Date is required'),
  notes: yup.string().optional(),
  recurring: yup.boolean().default(false),
});

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function AddTransaction() {
  const navigate = useNavigate();
  const { addTransaction } = useFinance();

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      type: 'expense',
      date: new Date().toISOString().split('T')[0],
      recurring: false,
    },
  });

  const currentType = watch('type');

  const onSubmit = (data) => {
    addTransaction(data);
    toast.success('Transaction added successfully! 🎉');
    reset();
    navigate('/transactions');
  };

  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate">
      <div className="page-header">
        <div>
          <button className="btn btn-secondary btn-sm back-btn" onClick={() => navigate(-1)}>
            <RiArrowLeftLine /> Back
          </button>
          <h1 className="page-title" style={{ marginTop: '0.5rem' }}>Add Transaction</h1>
          <p className="page-subtitle">Record a new income or expense</p>
        </div>
      </div>

      <div className="add-txn-layout">
        <div className="add-txn-form-wrap card">
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            {/* Type Selector */}
            <div className="form-group">
              <label className="form-label">Transaction Type</label>
              <div className="type-selector">
                {['income', 'expense'].map((t) => (
                  <label key={t} className="type-option-card">
                    <input type="radio" value={t} {...register('type')} />
                    <span className={`type-option-inner ${t} ${currentType === t ? 'selected' : ''}`}>
                      <span className="type-option-icon">{t === 'income' ? '↑' : '↓'}</span>
                      <span className="type-option-text">{t === 'income' ? 'Income' : 'Expense'}</span>
                    </span>
                  </label>
                ))}
              </div>
              {errors.type && <p className="form-error">{errors.type.message}</p>}
            </div>

            <div className="add-txn-grid">
              {/* Title */}
              <div className="form-group span-2">
                <label className="form-label">Title *</label>
                <input
                  id="txn-title"
                  className="form-input"
                  placeholder="e.g. Netflix Subscription"
                  {...register('title')}
                />
                {errors.title && <p className="form-error">{errors.title.message}</p>}
              </div>

              {/* Amount */}
              <div className="form-group">
                <label className="form-label">Amount (₹) *</label>
                <input
                  id="txn-amount"
                  type="number"
                  className="form-input"
                  placeholder="0.00"
                  step="0.01"
                  {...register('amount')}
                />
                {errors.amount && <p className="form-error">{errors.amount.message}</p>}
              </div>

              {/* Category */}
              <div className="form-group">
                <label className="form-label">Category *</label>
                <select id="txn-category" className="form-input" {...register('category')}>
                  <option value="">Select category</option>
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                {errors.category && <p className="form-error">{errors.category.message}</p>}
              </div>

              {/* Date */}
              <div className="form-group">
                <label className="form-label">Date *</label>
                <input
                  id="txn-date"
                  type="date"
                  className="form-input"
                  {...register('date')}
                />
                {errors.date && <p className="form-error">{errors.date.message}</p>}
              </div>

              {/* Notes */}
              <div className="form-group">
                <label className="form-label">Notes</label>
                <input
                  id="txn-notes"
                  className="form-input"
                  placeholder="Optional note..."
                  {...register('notes')}
                />
              </div>
            </div>

            {/* Recurring */}
            <div className="form-group">
              <label className="recurring-toggle-row">
                <div>
                  <p style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.9rem' }}>Recurring Transaction</p>
                  <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>This transaction repeats monthly</p>
                </div>
                <label className="toggle-switch">
                  <input type="checkbox" id="txn-recurring" {...register('recurring')} />
                  <span className="toggle-slider" />
                </label>
              </label>
            </div>

            {/* Actions */}
            <div className="add-txn-actions">
              <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary btn-lg"
                disabled={isSubmitting}
                id="submit-transaction-btn"
              >
                <RiAddLine />
                {isSubmitting ? 'Adding...' : 'Add Transaction'}
              </button>
            </div>
          </form>
        </div>


      </div>
    </motion.div>
  );
}
