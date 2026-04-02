import { useApp } from '../../context/AppContext';
import styles from './SummaryCards.module.css';
import { HiOutlineCurrencyDollar, HiOutlineTrendingUp, HiOutlineTrendingDown, HiOutlineChartPie } from 'react-icons/hi';

function formatCurrency(val) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
}

export default function SummaryCards() {
  const { state } = useApp();
  const { insights } = state;

  if (!insights) return null;

  const cards = [
    {
      label: 'Total Balance',
      value: formatCurrency(insights.totalBalance),
      icon: <HiOutlineCurrencyDollar />,
      iconClass: styles.balanceIcon,
      cardClass: styles.balance,
      footer: `${insights.transactionCount} total transactions`,
      change: null
    },
    {
      label: 'Total Income',
      value: formatCurrency(insights.totalIncome),
      icon: <HiOutlineTrendingUp />,
      iconClass: styles.incomeIcon,
      cardClass: styles.income,
      footer: 'Last 6 months',
      change: '+12.5%'
    },
    {
      label: 'Total Expenses',
      value: formatCurrency(insights.totalExpenses),
      icon: <HiOutlineTrendingDown />,
      iconClass: styles.expenseIcon,
      cardClass: styles.expense,
      footer: 'Last 6 months',
      change: insights.spendingChange > 0 ? `+${insights.spendingChange}%` : `${insights.spendingChange}%`
    },
    {
      label: 'Savings Rate',
      value: `${insights.savingsRate}%`,
      icon: <HiOutlineChartPie />,
      iconClass: styles.savingsIcon,
      cardClass: styles.savings,
      footer: 'Goal: 30%',
      change: insights.savingsRate >= 30 ? 'On track' : 'Below target'
    }
  ];

  return (
    <div className={styles.grid}>
      {cards.map((card, i) => (
        <div
          key={card.label}
          className={`${styles.card} ${card.cardClass} glass-card`}
          style={{ animationDelay: `${i * 80}ms` }}
        >
          <div className={styles.cardHeader}>
            <span className={styles.cardLabel}>{card.label}</span>
            <div className={`${styles.cardIcon} ${card.iconClass}`}>{card.icon}</div>
          </div>
          <div className={styles.cardValue}>{card.value}</div>
          <div className={styles.cardFooter}>
            {card.change && (
              <span className={
                card.change.startsWith('+') || card.change === 'On track'
                  ? styles.positive
                  : card.change === 'Below target'
                    ? styles.negative
                    : card.change.startsWith('-') ? styles.positive : styles.negative
              }>
                {card.change}
              </span>
            )}
            <span>{card.footer}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
