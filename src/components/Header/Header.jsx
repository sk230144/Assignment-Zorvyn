import { useApp } from '../../context/AppContext';
import styles from './Header.module.css';
import { HiPlus, HiDownload, HiSun, HiMoon } from 'react-icons/hi';

export default function Header() {
  const { state, dispatch, isAdmin } = useApp();

  const now = new Date();
  const dateStr = now.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const titles = {
    dashboard: 'Dashboard',
    transactions: 'Transactions',
    insights: 'Insights'
  };

  function handleExport() {
    const data = state.transactions;
    const csv = [
      ['Date', 'Description', 'Category', 'Type', 'Amount', 'Status'].join(','),
      ...data.map(t => [t.date, `"${t.description}"`, t.category, t.type, t.amount, t.status].join(','))
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `finvue-transactions-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <h1 className={styles.greeting}>
          {titles[state.activeView] || 'Dashboard'}
        </h1>
        <p className={styles.date}>{dateStr}</p>
      </div>

      <div className={styles.right}>
        {/* Desktop role badge */}
        <span className={`${styles.roleBadge} ${isAdmin ? styles.admin : styles.viewer}`}>
          {isAdmin ? '🛡️ Admin' : '👁️ Viewer'}
        </span>

        {/* Mobile role toggle */}
        <div className={styles.mobileRoleToggle}>
          <button
            className={`${styles.mobileRoleBtn} ${state.role === 'admin' ? styles.mobileRoleActive : ''}`}
            onClick={() => dispatch({ type: 'SET_ROLE', payload: 'admin' })}
          >
            Admin
          </button>
          <button
            className={`${styles.mobileRoleBtn} ${state.role === 'viewer' ? styles.mobileRoleActive : ''}`}
            onClick={() => dispatch({ type: 'SET_ROLE', payload: 'viewer' })}
          >
            Viewer
          </button>
        </div>

        <button
          className={styles.themeToggle}
          onClick={() => dispatch({ type: 'SET_THEME', payload: state.theme === 'dark' ? 'light' : 'dark' })}
          title={state.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {state.theme === 'dark' ? <HiSun size={18} /> : <HiMoon size={18} />}
        </button>

        <button className={styles.exportBtn} onClick={handleExport}>
          <HiDownload size={16} />
          <span className={styles.exportBtnText}>Export CSV</span>
        </button>

        {isAdmin && state.activeView !== 'insights' && (
          <button
            className={styles.addBtn}
            onClick={() => dispatch({ type: 'OPEN_MODAL' })}
          >
            <HiPlus size={16} />
            Add Transaction
          </button>
        )}
      </div>
    </header>
  );
}
