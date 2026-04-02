import { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { CATEGORY_COLORS, CATEGORY_ICONS } from '../../data/mockData';
import styles from './Transactions.module.css';
import { HiSearch, HiPencil, HiTrash, HiRefresh, HiChevronLeft, HiChevronRight } from 'react-icons/hi';

const PAGE_SIZE = 12;

const ALL_CATEGORIES = [
  'Food & Dining', 'Shopping', 'Transportation', 'Entertainment',
  'Utilities', 'Healthcare', 'Education', 'Travel', 'Subscriptions',
  'Rent', 'Salary', 'Freelance', 'Investments', 'Refund', 'Gift'
];

export default function Transactions() {
  const { state, dispatch, getFilteredTransactions, isAdmin } = useApp();
  const { filters } = state;
  const [currentPage, setCurrentPage] = useState(1);

  const filtered = useMemo(() => getFilteredTransactions(), [getFilteredTransactions]);
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  function updateFilter(key, value) {
    dispatch({ type: 'SET_FILTER', payload: { [key]: value } });
    setCurrentPage(1);
  }

  function toggleSort(sortBy) {
    if (filters.sortBy === sortBy) {
      updateFilter('sortOrder', filters.sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      dispatch({ type: 'SET_FILTER', payload: { sortBy, sortOrder: 'desc' } });
    }
  }

  function getSortIcon(col) {
    if (filters.sortBy !== col) return '';
    return filters.sortOrder === 'asc' ? '↑' : '↓';
  }

  function formatDate(dateStr) {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short', day: 'numeric', year: 'numeric'
    });
  }

  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let end = Math.min(totalPages, start + maxVisible - 1);
    if (end - start < maxVisible - 1) {
      start = Math.max(1, end - maxVisible + 1);
    }
    for (let i = start; i <= end; i++) pages.push(i);
    return pages;
  };

  return (
    <div className={styles.container}>
      {/* Filters */}
      <div className={styles.filters}>
        <div className={styles.searchBox}>
          <HiSearch className={styles.searchIcon} />
          <input
            type="text"
            className={styles.searchInput}
            placeholder="Search transactions..."
            value={filters.search}
            onChange={e => updateFilter('search', e.target.value)}
          />
        </div>

        <div className={styles.filterRow}>
          <select
            className={styles.filterSelect}
            value={filters.category}
            onChange={e => updateFilter('category', e.target.value)}
          >
            <option value="all">All Categories</option>
            {ALL_CATEGORIES.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          <select
            className={styles.filterSelect}
            value={filters.type}
            onChange={e => updateFilter('type', e.target.value)}
          >
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          <select
            className={styles.filterSelect}
            value={filters.dateRange}
            onChange={e => updateFilter('dateRange', e.target.value)}
          >
            <option value="all">All Time</option>
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>

          <select
            className={styles.filterSelect}
            value={filters.status}
            onChange={e => updateFilter('status', e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
          </select>

          <button
            className={styles.resetBtn}
            onClick={() => {
              dispatch({ type: 'RESET_FILTERS' });
              setCurrentPage(1);
            }}
          >
            <HiRefresh size={14} />
            Reset
          </button>
        </div>
      </div>

      <div className={styles.resultCount}>
        Showing <strong>{paginated.length}</strong> of <strong>{filtered.length}</strong> transactions
      </div>

      {/* Table */}
      <div className={`${styles.tableWrapper} glass-card`}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th onClick={() => toggleSort('description')}>
                Transaction {getSortIcon('description') && <span className={styles.sortIndicator}>{getSortIcon('description')}</span>}
              </th>
              <th onClick={() => toggleSort('date')}>
                Date {getSortIcon('date') && <span className={styles.sortIndicator}>{getSortIcon('date')}</span>}
              </th>
              <th onClick={() => toggleSort('amount')}>
                Amount {getSortIcon('amount') && <span className={styles.sortIndicator}>{getSortIcon('amount')}</span>}
              </th>
              <th>Type</th>
              <th>Status</th>
              {isAdmin && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {paginated.length === 0 ? (
              <tr>
                <td colSpan={isAdmin ? 6 : 5}>
                  <div className={styles.emptyState}>
                    <div className={styles.emptyIcon}>📭</div>
                    <div className={styles.emptyTitle}>No transactions found</div>
                    <div className={styles.emptyText}>Try adjusting your filters or search terms</div>
                  </div>
                </td>
              </tr>
            ) : (
              paginated.map(t => (
                <tr key={t.id}>
                  <td>
                    <div className={styles.descCell}>
                      <div
                        className={styles.descIcon}
                        style={{ background: `${CATEGORY_COLORS[t.category]}15`, color: CATEGORY_COLORS[t.category] }}
                      >
                        {CATEGORY_ICONS[t.category] || '💰'}
                      </div>
                      <div className={styles.descText}>
                        <span className={styles.descName}>{t.description}</span>
                        <span className={styles.descCategory}>{t.category}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={styles.dateText}>{formatDate(t.date)}</span>
                  </td>
                  <td>
                    <span className={`${styles.amount} ${t.type === 'income' ? styles.amountIncome : styles.amountExpense}`}>
                      {t.type === 'income' ? '+' : '-'}${t.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </span>
                  </td>
                  <td>
                    <span className={`${styles.typeBadge} ${t.type === 'income' ? styles.typeIncome : styles.typeExpense}`}>
                      {t.type}
                    </span>
                  </td>
                  <td>
                    <span className={`${styles.statusBadge} ${t.status === 'completed' ? styles.statusCompleted : styles.statusPending}`}>
                      <span className={`${styles.statusDot} ${t.status === 'completed' ? styles.statusDotCompleted : styles.statusDotPending}`} />
                      {t.status}
                    </span>
                  </td>
                  {isAdmin && (
                    <td>
                      <div className={styles.actions}>
                        <button
                          className={styles.actionBtn}
                          title="Edit"
                          onClick={() => dispatch({ type: 'OPEN_MODAL', payload: t })}
                        >
                          <HiPencil />
                        </button>
                        <button
                          className={`${styles.actionBtn} ${styles.deleteBtn}`}
                          title="Delete"
                          onClick={() => {
                            if (confirm('Delete this transaction?')) {
                              dispatch({ type: 'DELETE_TRANSACTION', payload: t.id });
                            }
                          }}
                        >
                          <HiTrash />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className={styles.pagination}>
            <span className={styles.pageInfo}>
              Page {currentPage} of {totalPages}
            </span>
            <div className={styles.pageButtons}>
              <button
                className={styles.pageBtn}
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(p => p - 1)}
              >
                <HiChevronLeft />
              </button>
              {getPageNumbers().map(p => (
                <button
                  key={p}
                  className={`${styles.pageBtn} ${p === currentPage ? styles.activePage : ''}`}
                  onClick={() => setCurrentPage(p)}
                >
                  {p}
                </button>
              ))}
              <button
                className={styles.pageBtn}
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(p => p + 1)}
              >
                <HiChevronRight />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
