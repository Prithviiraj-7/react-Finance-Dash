import './Filters.css';

const CATEGORIES = ['All', 'Food', 'Travel', 'Rent', 'Shopping', 'Entertainment', 'Health', 'Utilities', 'Subscriptions'];
const TYPES = ['All', 'income', 'expense'];
const SORTS = [
  { value: 'date-desc', label: 'Date (Newest)' },
  { value: 'date-asc', label: 'Date (Oldest)' },
  { value: 'amount-desc', label: 'Amount (High)' },
  { value: 'amount-asc', label: 'Amount (Low)' },
  { value: 'category-asc', label: 'Category (A-Z)' },
];

export default function Filters({ filters, onChange }) {
  const { category, type, sort, dateFrom, dateTo } = filters;

  const set = (key, val) => onChange({ ...filters, [key]: val });

  return (
    <div className="filters-wrap">
      {/* Category */}
      <div className="filter-group">
        <label className="filter-label">Category</label>
        <select
          className="filter-select"
          value={category}
          onChange={(e) => set('category', e.target.value)}
          id="filter-category"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* Type */}
      <div className="filter-group">
        <label className="filter-label">Type</label>
        <div className="filter-pills">
          {TYPES.map((t) => (
            <button
              key={t}
              className={`filter-pill ${type === t ? 'active' : ''} ${t}`}
              onClick={() => set('type', t)}
              id={`filter-type-${t}`}
            >
              {t === 'All' ? 'All' : t === 'income' ? '↑ Income' : '↓ Expense'}
            </button>
          ))}
        </div>
      </div>

      {/* Sort */}
      <div className="filter-group">
        <label className="filter-label">Sort By</label>
        <select
          className="filter-select"
          value={sort}
          onChange={(e) => set('sort', e.target.value)}
          id="filter-sort"
        >
          {SORTS.map((s) => (
            <option key={s.value} value={s.value}>{s.label}</option>
          ))}
        </select>
      </div>

      {/* Date Range */}
      <div className="filter-group">
        <label className="filter-label">From</label>
        <input
          type="date"
          className="filter-select"
          value={dateFrom}
          onChange={(e) => set('dateFrom', e.target.value)}
          id="filter-date-from"
        />
      </div>
      <div className="filter-group">
        <label className="filter-label">To</label>
        <input
          type="date"
          className="filter-select"
          value={dateTo}
          onChange={(e) => set('dateTo', e.target.value)}
          id="filter-date-to"
        />
      </div>
    </div>
  );
}
