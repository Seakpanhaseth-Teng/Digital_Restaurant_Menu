import type { Category } from '@/types';

export interface CategoryTabsProps {
  categories: Category[];
  activeCategory: Category;
  onCategoryChange: (category: Category) => void;
}

export default function CategoryTabs({ categories, activeCategory, onCategoryChange }: CategoryTabsProps) {
  return (
    <div className="flex gap-2 overflow-x-auto px-4 py-3 scrollbar-hide" role="tablist" aria-label="Menu categories">
      {categories.map((cat) => {
        const isActive = cat === activeCategory;
        return (
          <button
            key={cat}
            role="tab"
            aria-pressed={isActive}
            aria-current={isActive ? 'true' : undefined}
            onClick={() => onCategoryChange(cat)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-all min-h-[44px] ${
              isActive
                ? 'bg-brand-600 text-white shadow-sm shadow-brand-600/20'
                : 'border border-gray-300 bg-white text-gray-700 hover:bg-brand-50 hover:text-brand-700 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-brand-400'
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
