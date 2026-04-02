// ===== FinVue — Mock Transaction Data =====

const CATEGORIES = {
  income: ['Salary', 'Freelance', 'Investments', 'Refund', 'Gift'],
  expense: ['Food & Dining', 'Shopping', 'Transportation', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Travel', 'Subscriptions', 'Rent']
};

const MERCHANTS = {
  'Food & Dining': ['Starbucks', 'Uber Eats', 'DoorDash', 'Whole Foods', 'Chipotle', 'Pizza Hut', 'McDonalds'],
  'Shopping': ['Amazon', 'Nike', 'Apple Store', 'IKEA', 'Target', 'Zara', 'Best Buy'],
  'Transportation': ['Uber', 'Lyft', 'Shell Gas', 'Parking', 'Metro Pass', 'Bolt'],
  'Entertainment': ['Netflix', 'Spotify', 'Steam', 'Cinema', 'Concert Tickets', 'Disney+'],
  'Utilities': ['Electric Co.', 'Water Bill', 'Internet Provider', 'Phone Bill', 'Gas Company'],
  'Healthcare': ['CVS Pharmacy', 'Dr. Smith', 'Dental Care', 'Eye Center', 'Gym Membership'],
  'Education': ['Coursera', 'Udemy', 'Books & Supplies', 'Tuition', 'Skillshare'],
  'Travel': ['Airbnb', 'Delta Airlines', 'Booking.com', 'Hotels.com', 'Travel Insurance'],
  'Subscriptions': ['Adobe CC', 'GitHub Pro', 'iCloud', 'Medium', 'ChatGPT Plus', 'Figma'],
  'Rent': ['Monthly Rent', 'Property Tax', 'Home Insurance'],
  'Salary': ['TechCorp Inc.', 'Monthly Salary'],
  'Freelance': ['Client Project', 'Design Work', 'Consulting Fee', 'Web Development'],
  'Investments': ['Stock Dividends', 'Crypto Returns', 'Bond Interest', 'ETF Returns'],
  'Refund': ['Amazon Refund', 'Store Credit', 'Tax Refund'],
  'Gift': ['Birthday Gift', 'Holiday Bonus', 'Cashback Reward']
};

function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomFloat(min, max, decimals = 2) {
  return parseFloat((Math.random() * (max - min) + min).toFixed(decimals));
}

function generateTransactions() {
  const transactions = [];
  let id = 1;
  
  // Generate transactions for 6 months
  for (let month = 0; month < 6; month++) {
    const year = 2025;
    const monthIndex = 6 + month; // July - December 2025
    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
    
    // Generate 1-2 salary entries per month
    transactions.push({
      id: id++,
      date: `${year}-${String(monthIndex + 1).padStart(2, '0')}-01`,
      description: 'TechCorp Inc.',
      category: 'Salary',
      type: 'income',
      amount: randomFloat(5200, 5500),
      status: 'completed'
    });

    // Random freelance income (60% chance per month)
    if (Math.random() > 0.4) {
      const cat = 'Freelance';
      const merchants = MERCHANTS[cat];
      transactions.push({
        id: id++,
        date: `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(randomBetween(5, 25)).padStart(2, '0')}`,
        description: merchants[randomBetween(0, merchants.length - 1)],
        category: cat,
        type: 'income',
        amount: randomFloat(500, 2500),
      status: 'completed'
      });
    }

    // Random investment income (40% chance)
    if (Math.random() > 0.6) {
      const cat = 'Investments';
      const merchants = MERCHANTS[cat];
      transactions.push({
        id: id++,
        date: `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(randomBetween(10, 28)).padStart(2, '0')}`,
        description: merchants[randomBetween(0, merchants.length - 1)],
        category: cat,
        type: 'income',
        amount: randomFloat(100, 800),
        status: 'completed'
      });
    }

    // Generate 15-25 expense transactions per month
    const expenseCount = randomBetween(15, 25);
    for (let i = 0; i < expenseCount; i++) {
      const category = CATEGORIES.expense[randomBetween(0, CATEGORIES.expense.length - 1)];
      const merchants = MERCHANTS[category];
      const merchant = merchants[randomBetween(0, merchants.length - 1)];
      
      let amount;
      switch (category) {
        case 'Rent': amount = randomFloat(1200, 1800); break;
        case 'Travel': amount = randomFloat(200, 1500); break;
        case 'Shopping': amount = randomFloat(20, 400); break;
        case 'Food & Dining': amount = randomFloat(8, 120); break;
        case 'Transportation': amount = randomFloat(5, 80); break;
        case 'Entertainment': amount = randomFloat(10, 100); break;
        case 'Utilities': amount = randomFloat(30, 200); break;
        case 'Healthcare': amount = randomFloat(20, 300); break;
        case 'Education': amount = randomFloat(15, 500); break;
        case 'Subscriptions': amount = randomFloat(5, 50); break;
        default: amount = randomFloat(10, 200);
      }

      const day = String(randomBetween(1, daysInMonth)).padStart(2, '0');
      const statuses = ['completed', 'completed', 'completed', 'pending'];
      
      transactions.push({
        id: id++,
        date: `${year}-${String(monthIndex + 1).padStart(2, '0')}-${day}`,
        description: merchant,
        category,
        type: 'expense',
        amount,
        status: statuses[randomBetween(0, statuses.length - 1)]
      });
    }
  }

  // Sort by date descending
  transactions.sort((a, b) => new Date(b.date) - new Date(a.date));
  return transactions;
}

export const mockTransactions = generateTransactions();

// ===== Derived data helpers =====
export function getMonthlyData(transactions) {
  const months = {};
  transactions.forEach(t => {
    const month = t.date.substring(0, 7); // "2025-07"
    if (!months[month]) months[month] = { month, income: 0, expenses: 0 };
    if (t.type === 'income') months[month].income += t.amount;
    else months[month].expenses += t.amount;
  });
  
  return Object.values(months)
    .sort((a, b) => a.month.localeCompare(b.month))
    .map(m => ({
      ...m,
      income: parseFloat(m.income.toFixed(2)),
      expenses: parseFloat(m.expenses.toFixed(2)),
      balance: parseFloat((m.income - m.expenses).toFixed(2)),
      name: new Date(m.month + '-15').toLocaleDateString('en-US', { month: 'short', year: '2-digit' })
    }));
}

export function getCategoryBreakdown(transactions) {
  const cats = {};
  transactions
    .filter(t => t.type === 'expense')
    .forEach(t => {
      if (!cats[t.category]) cats[t.category] = 0;
      cats[t.category] += t.amount;
    });
  
  return Object.entries(cats)
    .map(([name, value]) => ({ name, value: parseFloat(value.toFixed(2)) }))
    .sort((a, b) => b.value - a.value);
}

export function getBalanceTrend(transactions) {
  const sorted = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));
  let balance = 10000; // Starting balance
  const daily = {};
  
  sorted.forEach(t => {
    const date = t.date;
    if (!daily[date]) daily[date] = balance;
    if (t.type === 'income') balance += t.amount;
    else balance -= t.amount;
    daily[date] = parseFloat(balance.toFixed(2));
  });

  return Object.entries(daily).map(([date, balance]) => ({
    date,
    balance,
    name: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }));
}

export function getWeeklySpending(transactions) {
  const weeks = {};
  transactions
    .filter(t => t.type === 'expense')
    .forEach(t => {
      const d = new Date(t.date);
      const weekStart = new Date(d);
      weekStart.setDate(d.getDate() - d.getDay());
      const key = weekStart.toISOString().split('T')[0];
      if (!weeks[key]) weeks[key] = { week: key, amount: 0 };
      weeks[key].amount += t.amount;
    });
  
  return Object.values(weeks)
    .sort((a, b) => a.week.localeCompare(b.week))
    .map(w => ({
      ...w,
      amount: parseFloat(w.amount.toFixed(2)),
      name: new Date(w.week).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    }));
}

export function getDailySpendingForMonth(transactions, monthStr) {
  const daily = {};
  transactions
    .filter(t => t.type === 'expense' && t.date.startsWith(monthStr))
    .forEach(t => {
      if (!daily[t.date]) daily[t.date] = 0;
      daily[t.date] += t.amount;
    });

  return Object.entries(daily)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, amount]) => ({
      date,
      amount: parseFloat(amount.toFixed(2)),
      name: new Date(date).toLocaleDateString('en-US', { day: 'numeric' })
    }));
}

export function getInsights(transactions) {
  const expenses = transactions.filter(t => t.type === 'expense');
  const incomes = transactions.filter(t => t.type === 'income');

  // Highest spending category
  const catBreakdown = getCategoryBreakdown(transactions);
  const highestCategory = catBreakdown[0] || { name: 'N/A', value: 0 };

  // Total income, expenses, balance
  const totalIncome = incomes.reduce((s, t) => s + t.amount, 0);
  const totalExpenses = expenses.reduce((s, t) => s + t.amount, 0);

  // Monthly comparison
  const monthly = getMonthlyData(transactions);
  const lastMonth = monthly[monthly.length - 1];
  const prevMonth = monthly[monthly.length - 2];

  let spendingChange = 0;
  if (prevMonth && lastMonth) {
    spendingChange = ((lastMonth.expenses - prevMonth.expenses) / prevMonth.expenses * 100);
  }

  // Average daily spend
  const uniqueDays = new Set(expenses.map(t => t.date)).size;
  const avgDailySpend = uniqueDays > 0 ? totalExpenses / uniqueDays : 0;

  // Largest single transaction
  const largestExpense = expenses.reduce((max, t) => t.amount > max.amount ? t : max, { amount: 0 });
  const largestIncome = incomes.reduce((max, t) => t.amount > max.amount ? t : max, { amount: 0 });

  // Savings rate
  const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome * 100) : 0;

  return {
    highestCategory,
    totalIncome: parseFloat(totalIncome.toFixed(2)),
    totalExpenses: parseFloat(totalExpenses.toFixed(2)),
    totalBalance: parseFloat((totalIncome - totalExpenses + 10000).toFixed(2)),
    spendingChange: parseFloat(spendingChange.toFixed(1)),
    avgDailySpend: parseFloat(avgDailySpend.toFixed(2)),
    largestExpense,
    largestIncome,
    savingsRate: parseFloat(savingsRate.toFixed(1)),
    transactionCount: transactions.length,
    monthlyData: monthly,
    categoryBreakdown: catBreakdown
  };
}

export const CATEGORY_COLORS = {
  'Food & Dining': '#f97316',
  'Shopping': '#ec4899',
  'Transportation': '#3b82f6',
  'Entertainment': '#8b5cf6',
  'Utilities': '#14b8a6',
  'Healthcare': '#ef4444',
  'Education': '#6366f1',
  'Travel': '#06b6d4',
  'Subscriptions': '#f59e0b',
  'Rent': '#a855f7',
  'Salary': '#10b981',
  'Freelance': '#22d3ee',
  'Investments': '#84cc16',
  'Refund': '#64748b',
  'Gift': '#fbbf24'
};

export const CATEGORY_ICONS = {
  'Food & Dining': '🍔',
  'Shopping': '🛍️',
  'Transportation': '🚗',
  'Entertainment': '🎬',
  'Utilities': '⚡',
  'Healthcare': '🏥',
  'Education': '📚',
  'Travel': '✈️',
  'Subscriptions': '📱',
  'Rent': '🏠',
  'Salary': '💼',
  'Freelance': '💻',
  'Investments': '📈',
  'Refund': '↩️',
  'Gift': '🎁'
};
