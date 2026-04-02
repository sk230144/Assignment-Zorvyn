# FinVue — Finance Dashboard

A next-generation finance dashboard built with **React** and **CSS Modules**, featuring glassmorphism design, beautiful Recharts visualizations, role-based UI, and comprehensive financial insights.

![React](https://img.shields.io/badge/React-19-blue)
![Vite](https://img.shields.io/badge/Vite-8-purple)
![CSS Modules](https://img.shields.io/badge/Styling-CSS%20Modules-green)

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd finance-dashboard

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

---

## ✨ Features Overview

### 1. Dashboard Overview
- **Summary Cards**: Total Balance, Income, Expenses, and Savings Rate with animated counters
- **Time-based Visualization**: Area chart showing Income vs Expenses trend over 6 months, with a Balance trend toggle
- **Categorical Visualization**: Interactive donut chart showing spending breakdown by category with color-coded legend

### 2. Transactions Section
- Full transaction table with **description, date, amount, category, type, and status**
- **Search**: Real-time text search across description, category, and amount
- **Filtering**: By category, type (income/expense), status (completed/pending), and date range (7/30/90 days)
- **Sorting**: Click column headers to sort by date, amount, category, or description
- **Pagination**: Navigate through results with page controls
- **Empty State**: Graceful handling when no transactions match filters

### 3. Role-Based UI (RBAC)
- **Admin Role**: Can add, edit, and delete transactions via modal form
- **Viewer Role**: Read-only access — add/edit/delete actions are hidden
- **Role Toggle**: Switch between roles using the sidebar toggle
- Role persists across page refreshes via localStorage

### 4. Insights Section
- **6 Metric Cards**: Highest spending category, average daily spend, monthly change %, largest expense, savings rate, largest income
- **Monthly Comparison**: Bar chart comparing income vs expenses per month
- **Spending Radar**: Radar chart showing top 6 category distribution
- **Top Categories**: Ranked list with progress bars and percentage breakdown
- **Smart Tips**: Dynamic financial insights based on spending patterns

### 5. State Management
- **React Context + useReducer**: Centralized state for transactions, filters, role, and modal
- **Derived Data**: Insights, charts, and breakdowns computed from transaction state
- **localStorage Persistence**: Transactions and role survive page refresh
- **Memoized Filtering**: Filtered/sorted transactions recalculated efficiently via `useCallback`

### 6. UI/UX Quality
- **Dark Glassmorphism Theme**: Frosted glass cards with blur, gradients, and glowing accents
- **Responsive Design**: Works on desktop, tablet, and mobile with collapsible sidebar
- **Micro-animations**: Fade-in, scale-in, hover effects, and smooth transitions throughout
- **Typography**: Inter + JetBrains Mono font pairing for readability
- **Custom Scrollbar**: Styled to match the dark theme

---

## 🎨 Design Philosophy

- **Glassmorphism**: Translucent cards with backdrop-filter blur and subtle borders
- **Ambient Orbs**: Floating gradient orbs in the background for depth
- **Accent Gradient**: Indigo-to-purple-to-pink gradient used across CTAs and highlights
- **Dark-first**: Deep navy/midnight palette with carefully chosen contrast ratios
- **Monospace Numbers**: JetBrains Mono for all financial figures for precision

---

## 🛠 Tech Stack

| Technology | Purpose |
|-----------|---------|
| React 19 | UI Library |
| Vite 8 | Build Tool & Dev Server |
| CSS Modules | Scoped Component Styling |
| Recharts | Charts (Area, Pie, Bar, Radar) |
| React Icons | Icon Library (Heroicons) |
| Context + useReducer | State Management |
| localStorage | Data Persistence |

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Sidebar/          # Navigation & role toggle
│   ├── Header/           # Title, role badge, export, add button
│   ├── SummaryCards/     # Balance, income, expense, savings cards
│   ├── Charts/           # Area chart & donut pie chart
│   ├── RecentTransactions/ # Dashboard recent items list
│   ├── Transactions/     # Full table with filters & pagination
│   ├── TransactionModal/ # Add/Edit transaction form
│   └── Insights/         # Metrics, charts, rankings, tips
├── context/
│   └── AppContext.jsx    # Global state management
├── data/
│   └── mockData.js       # Generator + derived data helpers
├── App.jsx               # Root layout with view routing
├── App.module.css        # Layout styles
├── main.jsx              # Entry point
└── index.css             # Global design tokens & reset
```

---

## 📦 Optional Enhancements Implemented

- ✅ **Dark mode** (default theme)
- ✅ **Data persistence** via localStorage
- ✅ **Export functionality** (CSV download)
- ✅ **Animations & transitions** throughout
- ✅ **Advanced filtering** (multi-filter, search, sort, date range)

---

## 📝 License

MIT
