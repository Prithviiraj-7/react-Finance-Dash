Finance-Dashboard

A personal finance dashboard built with React and Vite. It allows users to track income and expenses, set category budgets, filter transaction histories, and view financial data through interactive charts.

Tech Stack

Frontend: React, Vite, React Context API, CSS

Custom Hooks: Budget tracking, currency formatting, debounced search, and transaction filtering

Project Structure

react-Finance-Dash/
└── React-Project-2/
    ├── public/
    ├── src/
    │   ├── Components/
    │   │   ├── BudgetCard/             # Budget progress and limit displays
    │   │   ├── Charts/                 # IncomeExpenseBar, MonthlyTrendLine, SpendingPieChart
    │   │   ├── EditTransactionModal/   # Modal for modifying existing transactions
    │   │   ├── Filters/                # Category, type, and date filter controls
    │   │   ├── Layout/                 # Main page wrapper
    │   │   ├── SearchBar/              # Debounced transaction search input
    │   │   ├── Sidebar/                # Navigation sidebar
    │   │   └── TransactionCard/        # Individual transaction list items
    │   ├── context/
    │   │   └── FinanceContext.jsx      # Global state for transactions and budgets
    │   ├── hooks/
    │   │   ├── useBudget.js
    │   │   ├── useCurrency.js
    │   │   ├── useDebounce.js
    │   │   └── useTransactions.js
    │   ├── pages/
    │   │   ├── AddTransaction/         # Form to log new income or expenses
    │   │   ├── Analytics/              # Detailed visual spending breakdowns
    │   │   ├── Budget/                 # Category budget management
    │   │   ├── Dashboard/              # Main overview and recent activity
    │   │   └── Transactions/           # Full searchable and filterable ledger
    │   ├── services/
    │   │   └── api.js                  # External service / currency API configuration
    │   ├── utils/
    │   │   └── currencyFormatter.js    # Currency display formatting helpers
    │   ├── App.jsx
    │   ├── App.css
    │   ├── index.css
    │   └── main.jsx
    ├── index.html
    ├── vite.config.js
    └── package.json


Features

Dashboard Overview: Summary of total balance, income, expenses, and recent transactions.

Transaction Management: Add, edit, and delete income or expense records.

Search and Filtering: Filter transactions by type, category, or keyword with debounced search.

Budgeting: Set spending limits per category and track progress with visual indicators.

Analytics: Visual breakdowns using bar charts (income vs. expense), line charts (monthly trends), and pie charts (category spending).

Currency Formatting: Multi-currency support and formatting utilities.

Setup and Installation

Prerequisites

Node.js (v16 or higher)

1. Clone the repository

git clone https://github.com/your-username/react-Finance-Dash.git
cd react-Finance-Dash/React-Project-2


2. Install dependencies

npm install


3. Start the development server

npm run dev


The application will be available at http://localhost:5173.

Available Scripts

npm run dev - Starts the Vite development server

npm run build - Builds the app for production

npm run lint - Runs ESLint to check code quality

npm run preview - Previews the production build locally
