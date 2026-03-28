import { RiSearchLine, RiCloseLine } from 'react-icons/ri';
import './SearchBar.css';

export default function SearchBar({ value, onChange, placeholder = 'Search transactions...' }) {
  return (
    <div className="search-bar">
      <RiSearchLine className="search-icon" />
      <input
        type="text"
        className="search-input"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        id="search-input"
      />
      {value && (
        <button className="search-clear" onClick={() => onChange('')}>
          <RiCloseLine />
        </button>
      )}
    </div>
  );
}
