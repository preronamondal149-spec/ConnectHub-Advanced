
import { Search, X } from "lucide-react";
import "../styles/SearchBar.css";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="search-bar">
      <Search size={20} aria-hidden="true" />

      <input
        type="search"
        aria-label="Search contacts"
        placeholder="Search by name, organization, or email..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />

      {value && (
        <button
          type="button"
          className="clear-search"
          aria-label="Clear search"
          onClick={() => onChange("")}
        >
          <X size={18} />
        </button>
      )}
    </div>
  );
}

export default SearchBar;
