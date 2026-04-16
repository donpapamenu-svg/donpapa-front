import { Search } from 'lucide-react';
import { categories, priceFilters } from '../data/mockData';

/**
 * FilterSection
 *
 * Props:
 *  - searchQuery   {string}         current search input value
 *  - onSearch      {function}       fires on every keystroke
 *  - activeCategory {string}        currently selected category id
 *  - onCategory    {function}       fires with category id when tab is clicked
 *  - activePrice   {string|null}    currently active price filter ('$', '$$', '$$$')
 *  - onPrice       {function}       fires with price string when filter is clicked
 */
export default function FilterSection({
  searchQuery,
  onSearch,
  activeCategory,
  onCategory,
  activePrice,
  onPrice,
}) {
  return (
    <section className="mb-12 space-y-6">
      {/* Search input */}
      <div className="relative group">
        <input
          id="search-input"
          type="text"
          value={searchQuery}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Find a signature..."
          className="w-full bg-surface-container-highest border-b border-outline-variant focus:border-primary-container focus:ring-0 py-4 pr-12 text-on-surface placeholder:text-outline font-label uppercase tracking-[0.2em] text-[10px] transition-all outline-none"
        />
        <Search
          size={20}
          strokeWidth={1.5}
          className="absolute right-0 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary-container transition-colors"
        />
      </div>

      <div className="flex flex-col gap-6">
        {/* Category tabs */}
        <div className="flex gap-4 overflow-x-auto hide-scrollbar">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`category-${cat.id}`}
                onClick={() => onCategory(cat.id)}
                className={`border-b-2 pb-1 font-label text-[10px] uppercase tracking-[0.2em] whitespace-nowrap transition-colors ${
                  isActive
                    ? 'border-primary-container text-white'
                    : 'border-transparent text-outline hover:text-on-surface'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Price filters */}
        <div className="flex gap-4 items-center opacity-60">
          <span className="font-label text-[9px] uppercase tracking-[0.3em] text-outline">
            Price
          </span>
          <div className="flex gap-3">
            {priceFilters.map((level) => (
              <button
                key={level}
                id={`price-filter-${level.replace(/\$/g, 's')}`}
                onClick={() => onPrice(activePrice === level ? null : level)}
                className={`font-label text-xs transition-colors ${
                  activePrice === level
                    ? 'text-primary'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
