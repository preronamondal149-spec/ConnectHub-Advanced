import type { ContactCategory } from '../types/Contact';
import '../styles/CategoryFilter.css';

type FilterCategory = 'All' | ContactCategory;

interface CategoryFilterProps {
  selectedCategory: FilterCategory;
  onCategoryChange: (category: FilterCategory) => void;
}

function CategoryFilter({
  selectedCategory,
  onCategoryChange
}: CategoryFilterProps) {

  const categories: FilterCategory[] = [
    'All',
    'Mentor',
    'Judge',
    'Sponsor'
  ];

  return (
    <div className="category-filter">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          aria-pressed={selectedCategory === category}
          className={`filter-btn ${
            selectedCategory === category ? 'active' : ''
          }`}
          onClick={() => onCategoryChange(category)}
        >
          {category === 'All' ? 'All Contacts' : category + 's'}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;