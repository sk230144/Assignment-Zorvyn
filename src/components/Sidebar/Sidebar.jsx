import { useApp } from '../../context/AppContext';
import styles from './Sidebar.module.css';
import { HiOutlineViewGrid, HiOutlineSwitchHorizontal, HiOutlineLightBulb } from 'react-icons/hi';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: <HiOutlineViewGrid /> },
  { id: 'transactions', label: 'Transactions', icon: <HiOutlineSwitchHorizontal /> },
  { id: 'insights', label: 'Insights', icon: <HiOutlineLightBulb /> },
];

export default function Sidebar() {
  const { state, dispatch, isAdmin } = useApp();

  return (
    <aside className={styles.sidebar}>
      {/* Logo — hidden on mobile */}
      <div className={styles.logo}>
        <div className={styles.logoIcon}>◈</div>
        <div>
          <div className={styles.logoText}>FinVue</div>
          <div className={styles.logoSub}>Finance Dashboard</div>
        </div>
      </div>

      <nav className={styles.nav}>
        <span className={styles.sectionLabel}>Menu</span>
        {NAV_ITEMS.map(item => (
          <button
            key={item.id}
            className={`${styles.navItem} ${state.activeView === item.id ? styles.active : ''}`}
            onClick={() => dispatch({ type: 'SET_VIEW', payload: item.id })}
          >
            <span className={styles.navIcon}>{item.icon}</span>
            <span className={styles.navLabel}>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Role toggle — visible only on desktop/tablet */}
      <div className={styles.roleSection}>
        <span className={styles.roleLabel}>
          Role: {isAdmin ? '🛡️ Admin' : '👁️ Viewer'}
        </span>
        <div className={styles.roleToggle}>
          <button
            className={`${styles.roleBtn} ${state.role === 'admin' ? styles.activeRole : ''}`}
            onClick={() => dispatch({ type: 'SET_ROLE', payload: 'admin' })}
          >
            Admin
          </button>
          <button
            className={`${styles.roleBtn} ${state.role === 'viewer' ? styles.activeRole : ''}`}
            onClick={() => dispatch({ type: 'SET_ROLE', payload: 'viewer' })}
          >
            Viewer
          </button>
        </div>
      </div>
    </aside>
  );
}
