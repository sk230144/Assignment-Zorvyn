import { useApp } from '../../context/AppContext';
import { CATEGORY_COLORS, CATEGORY_ICONS } from '../../data/mockData';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from 'recharts';
import styles from './Insights.module.css';

function formatCurrency(val) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
}

function formatShort(val) {
  if (val >= 1000) return `$${(val / 1000).toFixed(1)}k`;
  return `$${val}`;
}

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'rgba(15, 20, 40, 0.95)',
      backdropFilter: 'blur(12px)',
      border: '1px solid rgba(255,255,255,0.15)',
      borderRadius: '12px',
      padding: '12px 16px',
      boxShadow: '0 8px 32px rgba(0,0,0,0.4)'
    }}>
      <div style={{ fontSize: 12, fontWeight: 600, color: '#f1f5f9', marginBottom: 6 }}>{label}</div>
      {payload.map((entry, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, marginTop: 4 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: entry.color }} />
          <span style={{ color: '#94a3b8' }}>{entry.name}:</span>
          <span style={{ fontWeight: 600, fontFamily: "'JetBrains Mono', monospace", color: entry.color }}>
            ${Number(entry.value).toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function Insights() {
  const { state } = useApp();
  const { insights, monthlyData, categoryBreakdown } = state;

  if (!insights) return null;

  const radarData = categoryBreakdown.slice(0, 6).map(c => ({
    category: c.name.split(' ')[0],
    value: c.value,
    fullMark: categoryBreakdown[0]?.value || 1
  }));

  const tips = [];
  if (insights.savingsRate < 20) {
    tips.push(`Your savings rate is ${insights.savingsRate}%. Consider cutting back on ${insights.highestCategory.name} to boost savings.`);
  } else if (insights.savingsRate >= 30) {
    tips.push(`Great job! Your ${insights.savingsRate}% savings rate exceeds the recommended 20%. Keep it up!`);
  } else {
    tips.push(`Your savings rate of ${insights.savingsRate}% is healthy. Push for 30% by optimizing ${insights.highestCategory.name} spending.`);
  }

  if (insights.spendingChange > 10) {
    tips.push(`⚠️ Your spending increased by ${insights.spendingChange}% compared to last month. Review your recent transactions.`);
  } else if (insights.spendingChange < -5) {
    tips.push(`📉 You reduced spending by ${Math.abs(insights.spendingChange)}% this month — well done!`);
  }

  const totalExpense = categoryBreakdown.reduce((s, c) => s + c.value, 0);

  return (
    <div className={styles.container}>
      {/* Insight Metric Cards */}
      <div className={styles.grid}>
        <div className={`${styles.insightCard} glass-card`}>
          <span className={styles.cardIcon}>🏆</span>
          <div className={styles.cardLabel}>Highest Spending</div>
          <div className={styles.cardValue}>{insights.highestCategory.name}</div>
          <div className={styles.cardSub}>
            {formatCurrency(insights.highestCategory.value)} total
          </div>
        </div>

        <div className={`${styles.insightCard} glass-card`}>
          <span className={styles.cardIcon}>📊</span>
          <div className={styles.cardLabel}>Avg Daily Spend</div>
          <div className={styles.cardValue}>{formatCurrency(insights.avgDailySpend)}</div>
          <div className={styles.cardSub}>Across all categories</div>
        </div>

        <div className={`${styles.insightCard} glass-card`}>
          <span className={styles.cardIcon}>📈</span>
          <div className={styles.cardLabel}>Monthly Change</div>
          <div className={`${styles.cardValue} ${insights.spendingChange > 0 ? styles.danger : styles.success}`}>
            {insights.spendingChange > 0 ? '+' : ''}{insights.spendingChange}%
          </div>
          <div className={styles.cardSub}>vs previous month</div>
        </div>

        <div className={`${styles.insightCard} glass-card`}>
          <span className={styles.cardIcon}>💰</span>
          <div className={styles.cardLabel}>Largest Expense</div>
          <div className={styles.cardValue}>{formatCurrency(insights.largestExpense.amount)}</div>
          <div className={styles.cardSub}>{insights.largestExpense.description || 'N/A'}</div>
        </div>

        <div className={`${styles.insightCard} glass-card`}>
          <span className={styles.cardIcon}>🎯</span>
          <div className={styles.cardLabel}>Savings Rate</div>
          <div className={`${styles.cardValue} ${insights.savingsRate >= 20 ? styles.success : styles.warning}`}>
            {insights.savingsRate}%
          </div>
          <div className={styles.cardSub}>Target: 20–30%</div>
        </div>

        <div className={`${styles.insightCard} glass-card`}>
          <span className={styles.cardIcon}>💵</span>
          <div className={styles.cardLabel}>Largest Income</div>
          <div className={styles.cardValue}>{formatCurrency(insights.largestIncome.amount)}</div>
          <div className={styles.cardSub}>{insights.largestIncome.description || 'N/A'}</div>
        </div>
      </div>

      {/* Charts Row */}
      <div className={styles.chartsRow}>
        <div className={`${styles.chartCard} glass-card`}>
          <div className={styles.chartHeader}>
            <div>
              <div className={styles.chartTitle}>Monthly Comparison</div>
              <div className={styles.chartSub}>Income vs Expenses by month</div>
            </div>
          </div>
          <div className={styles.chartContainer}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="name" stroke="var(--text-tertiary)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-tertiary)" fontSize={11} tickLine={false} axisLine={false} tickFormatter={formatShort} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="income" name="Income" fill="#10b981" radius={[4, 4, 0, 0]} maxBarSize={32} />
                <Bar dataKey="expenses" name="Expenses" fill="#ef4444" radius={[4, 4, 0, 0]} maxBarSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className={`${styles.chartCard} glass-card`}>
          <div className={styles.chartHeader}>
            <div>
              <div className={styles.chartTitle}>Spending Radar</div>
              <div className={styles.chartSub}>Top 6 categories distribution</div>
            </div>
          </div>
          <div className={styles.chartContainer}>
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.06)" />
                <PolarAngleAxis dataKey="category" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                <PolarRadiusAxis tick={false} axisLine={false} />
                <Radar name="Spending" dataKey="value" stroke="#6366f1" fill="#6366f1" fillOpacity={0.2} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Top Categories */}
      <div className={`${styles.topCategories} glass-card`}>
        <h3 className={styles.topCatHeader}>Top Spending Categories</h3>
        <div className={styles.catList}>
          {categoryBreakdown.slice(0, 7).map((cat, i) => {
            const pct = ((cat.value / totalExpense) * 100).toFixed(1);
            const maxVal = categoryBreakdown[0]?.value || 1;
            return (
              <div key={cat.name} className={styles.catItem}>
                <div className={styles.catRank}>{i + 1}</div>
                <span className={styles.catIcon}>{CATEGORY_ICONS[cat.name] || '💰'}</span>
                <div className={styles.catInfo}>
                  <div className={styles.catName}>{cat.name}</div>
                  <div className={styles.catBar}>
                    <div
                      className={styles.catBarFill}
                      style={{
                        width: `${(cat.value / maxVal) * 100}%`,
                        background: CATEGORY_COLORS[cat.name] || '#6366f1'
                      }}
                    />
                  </div>
                </div>
                <div>
                  <div className={styles.catAmount}>{formatCurrency(cat.value)}</div>
                  <div className={styles.catPercent}>{pct}%</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tips */}
      {tips.map((tip, i) => (
        <div key={i} className={`${styles.tipCard} glass-card`}>
          <div className={styles.tipLabel}>💡 Financial Insight</div>
          <div className={styles.tipText}>{tip}</div>
        </div>
      ))}
    </div>
  );
}
