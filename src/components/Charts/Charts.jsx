import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import { CATEGORY_COLORS } from '../../data/mockData';
import styles from './Charts.module.css';

function formatCurrency(val) {
  if (val >= 1000) return `$${(val / 1000).toFixed(1)}k`;
  return `$${val}`;
}

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className={styles.customTooltip}>
      <div className={styles.tooltipLabel}>{label}</div>
      {payload.map((entry, i) => (
        <div key={i} className={styles.tooltipRow}>
          <span className={styles.tooltipDot} style={{ background: entry.color }} />
          <span style={{ color: 'var(--text-secondary)' }}>{entry.name}:</span>
          <span className={styles.tooltipValue} style={{ color: entry.color }}>
            ${Number(entry.value).toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function Charts() {
  const { state } = useApp();
  const [chartView, setChartView] = useState('overview');

  const monthlyData = state.monthlyData || [];
  const categoryBreakdown = state.categoryBreakdown || [];
  const balanceTrend = state.balanceTrend || [];

  const totalExpenses = categoryBreakdown.reduce((s, c) => s + c.value, 0);

  return (
    <div className={styles.chartsGrid}>
      {/* Time-based Chart */}
      <div className={`${styles.chartCard} glass-card`}>
        <div className={styles.chartHeader}>
          <div>
            <div className={styles.chartTitle}>Financial Overview</div>
            <div className={styles.chartSubtitle}>Income vs Expenses trend</div>
          </div>
          <div className={styles.periodTabs}>
            <button
              className={`${styles.periodTab} ${chartView === 'overview' ? styles.active : ''}`}
              onClick={() => setChartView('overview')}
            >
              Overview
            </button>
            <button
              className={`${styles.periodTab} ${chartView === 'balance' ? styles.active : ''}`}
              onClick={() => setChartView('balance')}
            >
              Balance
            </button>
          </div>
        </div>

        <div className={styles.chartContainer}>
          <ResponsiveContainer width="100%" height="100%">
            {chartView === 'overview' ? (
              <AreaChart data={monthlyData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradExpense" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ef4444" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="name" stroke="var(--text-tertiary)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-tertiary)" fontSize={11} tickLine={false} axisLine={false} tickFormatter={formatCurrency} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="income" name="Income" stroke="#10b981" strokeWidth={2.5} fill="url(#gradIncome)" />
                <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#ef4444" strokeWidth={2.5} fill="url(#gradExpense)" />
              </AreaChart>
            ) : (
              <AreaChart data={balanceTrend} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradBalance" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="name" stroke="var(--text-tertiary)" fontSize={11} tickLine={false} axisLine={false} interval="preserveStartEnd" />
                <YAxis stroke="var(--text-tertiary)" fontSize={11} tickLine={false} axisLine={false} tickFormatter={formatCurrency} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="balance" name="Balance" stroke="#6366f1" strokeWidth={2.5} fill="url(#gradBalance)" />
              </AreaChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>

      {/* Categorical Chart */}
      <div className={`${styles.chartCard} glass-card`}>
        <div className={styles.chartHeader}>
          <div>
            <div className={styles.chartTitle}>Spending Breakdown</div>
            <div className={styles.chartSubtitle}>By category</div>
          </div>
        </div>

        <div className={styles.pieContainer}>
          <div className={styles.pieChart}>
            <ResponsiveContainer width={180} height={180}>
              <PieChart>
                <Pie
                  data={categoryBreakdown.slice(0, 8)}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={3}
                  dataKey="value"
                  stroke="none"
                >
                  {categoryBreakdown.slice(0, 8).map((entry, i) => (
                    <Cell key={i} fill={CATEGORY_COLORS[entry.name] || `hsl(${i * 40}, 70%, 60%)`} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className={styles.pieLegend}>
            {categoryBreakdown.slice(0, 8).map((cat) => (
              <div key={cat.name} className={styles.legendItem}>
                <span className={styles.legendDot} style={{ background: CATEGORY_COLORS[cat.name] || '#666' }} />
                <span className={styles.legendName}>{cat.name}</span>
                <span className={styles.legendValue}>
                  {((cat.value / totalExpenses) * 100).toFixed(0)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
