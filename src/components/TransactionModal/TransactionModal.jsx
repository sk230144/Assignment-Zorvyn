import { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import styles from './TransactionModal.module.css';
import { HiX } from 'react-icons/hi';

const EXPENSE_CATEGORIES = [
  'Food & Dining', 'Shopping', 'Transportation', 'Entertainment',
  'Utilities', 'Healthcare', 'Education', 'Travel', 'Subscriptions', 'Rent'
];

const INCOME_CATEGORIES = ['Salary', 'Freelance', 'Investments', 'Refund', 'Gift'];

export default function TransactionModal() {
  const { state, dispatch } = useApp();
  const { modalOpen, editingTransaction } = state;

  const [form, setForm] = useState({
    description: '',
    amount: '',
    category: 'Food & Dining',
    type: 'expense',
    date: new Date().toISOString().split('T')[0],
    status: 'completed'
  });

  useEffect(() => {
    if (editingTransaction) {
      setForm({
        description: editingTransaction.description,
        amount: String(editingTransaction.amount),
        category: editingTransaction.category,
        type: editingTransaction.type,
        date: editingTransaction.date,
        status: editingTransaction.status
      });
    } else {
      setForm({
        description: '',
        amount: '',
        category: 'Food & Dining',
        type: 'expense',
        date: new Date().toISOString().split('T')[0],
        status: 'completed'
      });
    }
  }, [editingTransaction, modalOpen]);

  if (!modalOpen) return null;

  const categories = form.type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.description || !form.amount || !form.date) return;

    const data = {
      ...form,
      amount: parseFloat(form.amount)
    };

    if (editingTransaction) {
      dispatch({ type: 'UPDATE_TRANSACTION', payload: { ...data, id: editingTransaction.id } });
    } else {
      dispatch({
        type: 'ADD_TRANSACTION',
        payload: { ...data, id: Date.now() }
      });
    }
  }

  function handleTypeChange(type) {
    const newCategories = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
    setForm(f => ({
      ...f,
      type,
      category: newCategories[0]
    }));
  }

  return (
    <div className={styles.overlay} onClick={() => dispatch({ type: 'CLOSE_MODAL' })}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h2 className={styles.modalTitle}>
            {editingTransaction ? 'Edit Transaction' : 'Add Transaction'}
          </h2>
          <button className={styles.closeBtn} onClick={() => dispatch({ type: 'CLOSE_MODAL' })}>
            <HiX />
          </button>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label className={styles.label}>Type</label>
            <div className={styles.typeToggle}>
              <button
                type="button"
                className={`${styles.typeBtn} ${form.type === 'expense' ? styles.activeExpense : ''}`}
                onClick={() => handleTypeChange('expense')}
              >
                Expense
              </button>
              <button
                type="button"
                className={`${styles.typeBtn} ${form.type === 'income' ? styles.activeIncome : ''}`}
                onClick={() => handleTypeChange('income')}
              >
                Income
              </button>
            </div>
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Description</label>
            <input
              className={styles.input}
              type="text"
              placeholder="e.g. Starbucks Coffee"
              value={form.description}
              onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
              required
            />
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label className={styles.label}>Amount ($)</label>
              <input
                className={styles.input}
                type="number"
                step="0.01"
                min="0"
                placeholder="0.00"
                value={form.amount}
                onChange={e => setForm(f => ({ ...f, amount: e.target.value }))}
                required
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Date</label>
              <input
                className={styles.input}
                type="date"
                value={form.date}
                onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
                required
              />
            </div>
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label className={styles.label}>Category</label>
              <select
                className={styles.input}
                value={form.category}
                onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
              >
                {categories.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Status</label>
              <select
                className={styles.input}
                value={form.status}
                onChange={e => setForm(f => ({ ...f, status: e.target.value }))}
              >
                <option value="completed">Completed</option>
                <option value="pending">Pending</option>
              </select>
            </div>
          </div>
        </form>

        <div className={styles.actions}>
          <button
            className={styles.cancelBtn}
            onClick={() => dispatch({ type: 'CLOSE_MODAL' })}
          >
            Cancel
          </button>
          <button className={styles.submitBtn} onClick={handleSubmit}>
            {editingTransaction ? 'Save Changes' : 'Add Transaction'}
          </button>
        </div>
      </div>
    </div>
  );
}
