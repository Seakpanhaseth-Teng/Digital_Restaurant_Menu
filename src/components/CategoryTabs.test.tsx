import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import CategoryTabs from '@/components/CategoryTabs';

describe('CategoryTabs', () => {
  const categories = ['All', 'Mains', 'Appetizers', 'Desserts', 'Drinks'];
  const onCategoryChange = vi.fn();

  it('renders all categories', () => {
    render(
      <CategoryTabs
        categories={categories}
        activeCategory="All"
        onCategoryChange={onCategoryChange}
      />
    );

    categories.forEach((cat) => {
      expect(screen.getByRole('tab', { name: cat })).toBeInTheDocument();
    });
  });

  it('marks active category as pressed', () => {
    render(
      <CategoryTabs
        categories={categories}
        activeCategory="Mains"
        onCategoryChange={onCategoryChange}
      />
    );

    const mainsButton = screen.getByRole('tab', { name: 'Mains' });
    expect(mainsButton).toHaveAttribute('aria-current', 'true');

    const allButton = screen.getByRole('tab', { name: 'All' });
    expect(allButton.hasAttribute('aria-current')).toBe(false);
  });

  it('calls onCategoryChange when a category is clicked', () => {
    render(
      <CategoryTabs
        categories={categories}
        activeCategory="All"
        onCategoryChange={onCategoryChange}
      />
    );

    fireEvent.click(screen.getByRole('tab', { name: 'Desserts' }));
    expect(onCategoryChange).toHaveBeenCalledWith('Desserts');
  });

  it('has tablist role with aria-label', () => {
    render(
      <CategoryTabs
        categories={categories}
        activeCategory="All"
        onCategoryChange={onCategoryChange}
      />
    );

    const tablist = screen.getByRole('tablist');
    expect(tablist).toHaveAttribute('aria-label', 'Menu categories');
  });
});
