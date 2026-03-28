import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-toastify';
import { RiCloseLine, RiSaveLine } from 'react-icons/ri';
import { useFinance } from '../../context/FinanceContext';
import './EditTransactionModal.css';

const CATEGORIES = ['Food', 'Travel', 'Rent', 'Shopping', 'Entertainment', 'Health', 'Utilities', 'Subscriptions'];

const schema = yup.object({
  title: yup.string().required('Title is required').min(2, 'Too short'),
  amount: yup.number().typeError('Enter a valid amount').positive('Must be positive').required('Amount required'),
  category: yup.string().required('Category required'),
  type: yup.string().oneOf(['income', 'expense']).required(),
  date: yup.string().required('Date is required'),
  notes: yup.string(),
  recurring: yup.boolean(),
});

export default function EditTransactionModal({ transaction, onClose }) {
  const { updateTransaction } = useFinance();

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: transaction,
  });

  useEffect(() => {
    reset(transaction);
  }, [transaction, reset]);

  const onSubmit = (data) => {
    updateTransaction(transaction.id, data);
    toast.success('Transaction updated!');
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        className="modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="modal-panel"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="modal-header">
            <h2>Edit Transaction</h2>
            <button className="modal-close" onClick={onClose}><RiCloseLine /></button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="modal-form">
            {/* Type Toggle */}
            <div className="form-group">
              <label className="form-label">Type</label>
              <div className="type-toggle">
                {['income', 'expense'].map((t) => (
                  <label key={t} className="type-option">
                    <input type="radio" value={t} {...register('type')} />
                    <span className={`type-label ${t}`}>
                      {t === 'income' ? '↑ Income' : '↓ Expense'}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="modal-grid">
              <div className="form-group">
                <label className="form-label">Title</label>
                <input className="form-input" placeholder="e.g. Netflix" {...register('title')} />
                {errors.title && <p className="form-error">{errors.title.message}</p>}
              </div>

              <div className="form-group">
                <label className="form-label">Amount (₹)</label>
                <input type="number" className="form-input" placeholder="0" {...register('amount')} />
                {errors.amount && <p className="form-error">{errors.amount.message}</p>}
              </div>

              <div className="form-group">
                <label className="form-label">Category</label>
                <select className="form-input" {...register('category')}>
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                {errors.category && <p className="form-error">{errors.category.message}</p>}
              </div>

              <div className="form-group">
                <label className="form-label">Date</label>
                <input type="date" className="form-input" {...register('date')} />
                {errors.date && <p className="form-error">{errors.date.message}</p>}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Notes</label>
              <input className="form-input" placeholder="Optional notes..." {...register('notes')} />
            </div>

            <div className="form-group">
              <label className="toggle-row">
                <span className="form-label" style={{ margin: 0 }}>Recurring transaction</span>
                <label className="toggle-switch">
                  <input type="checkbox" {...register('recurring')} />
                  <span className="toggle-slider" />
                </label>
              </label>
            </div>

            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
              <button type="submit" className="btn btn-primary" id="edit-save-btn">
                <RiSaveLine /> Save Changes
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
