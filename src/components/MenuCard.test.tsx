import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import MenuCard from '@/components/MenuCard';
import type { MenuItem } from '@/types';

const mockItem: MenuItem = {
  id: 'test-1',
  name: 'Test Dish',
  description: 'A delicious test dish',
  price: 12.99,
  category: 'Mains',
  image: '',
  createdAt: '2026-01-01T00:00:00Z',
  updatedAt: '2026-01-01T00:00:00Z',
};

const mockOnEdit = vi.fn();
const mockOnDelete = vi.fn();

describe('MenuCard', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders item name, description, price, and category', () => {
    render(
      <MenuCard item={mockItem} isAdmin={false} onEdit={mockOnEdit} onDelete={mockOnDelete} />
    );

    expect(screen.getByText('Test Dish')).toBeInTheDocument();
    expect(screen.getByText('A delicious test dish')).toBeInTheDocument();
    expect(screen.getByText('$12.99')).toBeInTheDocument();
    expect(screen.getByText('Mains')).toBeInTheDocument();
  });

  it('does not show admin buttons when isAdmin is false', () => {
    render(
      <MenuCard item={mockItem} isAdmin={false} onEdit={mockOnEdit} onDelete={mockOnDelete} />
    );

    expect(screen.queryByText('Edit')).not.toBeInTheDocument();
    expect(screen.queryByText('Delete')).not.toBeInTheDocument();
  });

  it('shows admin buttons when isAdmin is true', () => {
    render(
      <MenuCard item={mockItem} isAdmin={true} onEdit={mockOnEdit} onDelete={mockOnDelete} />
    );

    expect(screen.getByText('Edit')).toBeInTheDocument();
    expect(screen.getByText('Delete')).toBeInTheDocument();
  });

  it('calls onEdit when Edit button is clicked', () => {
    render(
      <MenuCard item={mockItem} isAdmin={true} onEdit={mockOnEdit} onDelete={mockOnDelete} />
    );

    fireEvent.click(screen.getByText('Edit'));
    expect(mockOnEdit).toHaveBeenCalledWith(mockItem);
  });

  it('calls onDelete when Delete button is clicked and confirmed', () => {
    vi.stubGlobal('confirm', () => true);
    render(
      <MenuCard item={mockItem} isAdmin={true} onEdit={mockOnEdit} onDelete={mockOnDelete} />
    );

    fireEvent.click(screen.getByText('Delete'));
    expect(mockOnDelete).toHaveBeenCalledWith('test-1');
    vi.unstubAllGlobals();
  });

  it('does not call onDelete when cancel is clicked', () => {
    vi.stubGlobal('confirm', () => false);
    render(
      <MenuCard item={mockItem} isAdmin={true} onEdit={mockOnEdit} onDelete={mockOnDelete} />
    );

    fireEvent.click(screen.getByText('Delete'));
    expect(mockOnDelete).not.toHaveBeenCalled();
    vi.unstubAllGlobals();
  });

  it('shows placeholder icon when no image is provided', () => {
    render(
      <MenuCard item={mockItem} isAdmin={false} onEdit={mockOnEdit} onDelete={mockOnDelete} />
    );

    // Placeholder SVG should be present (no img tag)
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(screen.getByText('Test Dish')).toBeInTheDocument();
  });
});
