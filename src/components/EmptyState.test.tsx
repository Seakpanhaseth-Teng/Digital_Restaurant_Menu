import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import EmptyState from '@/components/EmptyState';

describe('EmptyState', () => {
  const onAction = vi.fn();

  it('renders title and description', () => {
    render(
      <EmptyState
        title="No items found"
        description="Your menu is empty."
        actionLabel="Add Item"
        onAction={onAction}
      />
    );

    expect(screen.getByText('No items found')).toBeInTheDocument();
    expect(screen.getByText('Your menu is empty.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Add Item' })).toBeInTheDocument();
  });

  it('calls onAction when button is clicked', () => {
    render(
      <EmptyState
        title="No items found"
        description="Your menu is empty."
        actionLabel="Add Item"
        onAction={onAction}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Add Item' }));
    expect(onAction).toHaveBeenCalledTimes(1);
  });

  it('does not render action button when no actionLabel is provided', () => {
    render(
      <EmptyState title="No items" description="Nothing here." />
    );

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('renders without description', () => {
    render(<EmptyState title="No items" />);

    expect(screen.getByText('No items')).toBeInTheDocument();
    expect(screen.queryByText('Nothing here.')).not.toBeInTheDocument();
  });
});
