import { useEffect } from 'react';
import { useApp } from './context/AppContext';
import Sidebar from './components/Sidebar/Sidebar';
import Header from './components/Header/Header';
import SummaryCards from './components/SummaryCards/SummaryCards';
import Charts from './components/Charts/Charts';
import RecentTransactions from './components/RecentTransactions/RecentTransactions';
import Transactions from './components/Transactions/Transactions';
import Insights from './components/Insights/Insights';
import TransactionModal from './components/TransactionModal/TransactionModal';
import styles from './App.module.css';

function DashboardView() {
  return (
    <div className={styles.viewTransition}>
      <SummaryCards />
      <Charts />
      <RecentTransactions />
    </div>
  );
}

function TransactionsView() {
  return (
    <div className={styles.viewTransition}>
      <SummaryCards />
      <Transactions />
    </div>
  );
}

function InsightsView() {
  return (
    <div className={styles.viewTransition}>
      <Insights />
    </div>
  );
}

export default function App() {
  const { state } = useApp();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
  }, [state.theme]);

  const renderView = () => {
    switch (state.activeView) {
      case 'dashboard': return <DashboardView />;
      case 'transactions': return <TransactionsView />;
      case 'insights': return <InsightsView />;
      default: return <DashboardView />;
    }
  };

  return (
    <div className={styles.layout}>
      <Sidebar />
      <main className={styles.main}>
        <Header />
        <div className={styles.content} key={state.activeView}>
          {renderView()}
        </div>
      </main>
      <TransactionModal />
    </div>
  );
}
