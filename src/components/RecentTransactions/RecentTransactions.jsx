import { useApp } from '../../context/AppContext';
import { CATEGORY_COLORS, CATEGORY_ICONS } from '../../data/mockData';
import styles from './RecentTransactions.module.css';

export default function RecentTransactions() {
  const { state, dispatch } = useApp();
  const recent = state.transactions.slice(0, 8);

  function formatDate(dateStr) {
    return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }

  return (
    <div className={styles.container}>
      <div className={`${styles.card} glass-card`}>
        <div className={styles.cardHeader}>
          <h3 className={styles.cardTitle}>Recent Transactions</h3>
          <button
            className={styles.viewAll}
            onClick={() => dispatch({ type: 'SET_VIEW', payload: 'transactions' })}
          >
            View All →
          </button>
        </div>
        <ul className={styles.list}>
          {recent.map(t => (
            <li key={t.id} className={styles.item}>
              <div
                className={styles.icon}
                style={{
                  background: `${CATEGORY_COLORS[t.category]}15`,
                  color: CATEGORY_COLORS[t.category]
                }}
              >
                {CATEGORY_ICONS[t.category] || '💰'}
              </div>
              <div className={styles.info}>
                <div className={styles.name}>{t.description}</div>
                <div className={styles.category}>{t.category}</div>
              </div>
              <div className={styles.right}>
                <div className={`${styles.amount} ${t.type === 'income' ? styles.amountIncome : styles.amountExpense}`}>
                  {t.type === 'income' ? '+' : '-'}${t.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </div>
                <div className={styles.date}>{formatDate(t.date)}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
