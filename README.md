# FinanceIQ - Personal Finance Dashboard

FinanceIQ is a personal finance dashboard built with React. It helps track income and expenses, manage a monthly budget and understand spending habits through charts and category-wise breakdowns.

Transactions and budget settings are saved in the browser using localStorage, so the app can be used without a backend or database.

## Features

- **Dashboard:** View total income, expenses, net balance, top spending category and recent transactions.
- **Transactions:** Add, edit and delete income or expense records with a title, amount, category, date and optional notes. Transactions can also be marked as recurring.
- **Search and filters:** Search by title or notes, filter by category, transaction type and date range, and sort by date, amount or category.
- **Monthly budget:** Set a spending limit, check the remaining balance and view warnings when spending approaches or exceeds the limit.
- **Analytics:** View category-wise expenses, savings rate and income vs. expense comparisons over the last six months using pie, line and bar charts.
- **Exchange rates:** View INR to USD and EUR exchange rates fetched from an external API.

## Tech Stack

| Technology | Used for |
| --- | --- |
| React 19 | User interface |
| Vite 8 | Development server and build tool |
| React Router | Page navigation |
| React Context API | Shared transaction and budget state |
| Recharts | Financial charts |
| React Hook Form and Yup | Forms and input validation |
| Axios | Exchange rate API requests |
| Framer Motion | UI animations |
| React Icons and React Toastify | Icons and notifications |
| CSS | Styling |
| localStorage | Browser-based data storage |

## Getting Started

### Prerequisites

- Node.js 20.19+ (20.x) or 22.12+
- npm

### Run locally

Open a terminal in the repository root and navigate to the application folder:

```bash
cd React-Project-2
npm install
npm run dev
```

Open `http://localhost:5173` in your browser (or the URL printed in the terminal).

No `.env` file, database setup or API key is required. An internet connection is needed to fetch exchange rates.

**Note for Linux users:** The component folder is named `Components` in the repository, but imports refer to `components`. Rename the folder to `components` if you encounter module resolution errors on a case-sensitive filesystem.

## Project Structure

```text
react-Finance-Dash/
├── README.md
└── React-Project-2/
    ├── public/
    ├── src/
    │   ├── assets/
    │   ├── Components/       # Reusable UI components and charts
    │   ├── context/          # Shared finance state and localStorage
    │   ├── hooks/            # Transactions, budget, currency and search
    │   ├── pages/            # Dashboard, Transactions, Budget, Analytics
    │   ├── services/         # Exchange rate API
    │   ├── utils/            # Currency and date formatting
    │   ├── App.jsx           # Application routes
    │   ├── main.jsx          # Entry point
    │   └── index.css         # Global styles
    ├── package.json
    └── vite.config.js
```

## Pages

| Route | Description |
| --- | --- |
| `/dashboard` | Financial overview and recent transactions |
| `/transactions` | Transaction history, search, filters and editing |
| `/transactions/new` | Add a new transaction |
| `/budget` | Set and track the monthly budget |
| `/analytics` | Charts and spending breakdown |

## How Data Is Managed

`FinanceContext` stores transactions and the monthly budget. The custom hooks calculate financial summaries, spending by category and budget usage from this shared state. Changes are saved to localStorage automatically.

The app starts with sample transactions and a default monthly budget of ₹50,000. The sample transactions are dated March 2026, so the current month's budget and six-month charts may not show them. Add transactions with recent dates to try these features.

Data stays in the browser and is not synced across devices. Recurring transactions are marked for reference; they are not automatically created every month.

Exchange rates are fetched from `https://api.exchangerate-api.com/v4/latest/INR`. Transactions themselves are recorded in INR.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build the app for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |
