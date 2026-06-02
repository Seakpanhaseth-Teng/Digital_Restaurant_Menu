import { describe, it, expect } from 'vitest';
import { validateMenuItem } from './validation';

describe('validateMenuItem', () => {
  const validItem = {
    name: 'Test Item',
    description: 'A delicious test item',
    price: '5.99',
    category: 'Mains',
    image: '',
  };

  it('returns isValid true for valid data', () => {
    const result = validateMenuItem(validItem);
    expect(result.isValid).toBe(true);
    expect(result.errors).toEqual({});
  });

  it('rejects missing name', () => {
    const result = validateMenuItem({ ...validItem, name: '' });
    expect(result.isValid).toBe(false);
    expect(result.errors.name).toBeDefined();
  });

  it('rejects whitespace-only name', () => {
    const result = validateMenuItem({ ...validItem, name: '   ' });
    expect(result.isValid).toBe(false);
    expect(result.errors.name).toBeDefined();
  });

  it('rejects missing description', () => {
    const result = validateMenuItem({ ...validItem, description: '' });
    expect(result.isValid).toBe(false);
    expect(result.errors.description).toBeDefined();
  });

  it('rejects missing price', () => {
    const result = validateMenuItem({ ...validItem, price: '' });
    expect(result.isValid).toBe(false);
    expect(result.errors.price).toBeDefined();
  });

  it('rejects zero price', () => {
    const result = validateMenuItem({ ...validItem, price: '0' });
    expect(result.isValid).toBe(false);
    expect(result.errors.price).toBeDefined();
  });

  it('rejects negative price', () => {
    const result = validateMenuItem({ ...validItem, price: '-1' });
    expect(result.isValid).toBe(false);
    expect(result.errors.price).toBeDefined();
  });

  it('rejects missing category', () => {
    const result = validateMenuItem({ ...validItem, category: '' });
    expect(result.isValid).toBe(false);
    expect(result.errors.category).toBeDefined();
  });

  it('can return multiple errors at once', () => {
    const result = validateMenuItem({ name: '', description: '', price: '', category: '' });
    expect(result.isValid).toBe(false);
    expect(Object.keys(result.errors).length).toBe(4);
  });

  it('allows empty image', () => {
    const result = validateMenuItem({ ...validItem, image: '' });
    expect(result.isValid).toBe(true);
  });
});
