/* eslint-disable no-undef */
import { describe, it, expect, beforeEach } from 'vitest';
import { getMenuItems, saveMenuItems, addMenuItem, updateMenuItem, deleteMenuItem, seedIfEmpty } from './storage';

const mockItem1 = { id: '1', name: 'Item 1', price: 5.99, category: 'Mains', createdAt: '2024-01-01', updatedAt: '2024-01-01' };
const mockItem2 = { id: '2', name: 'Item 2', price: 3.49, category: 'Drinks', createdAt: '2024-01-02', updatedAt: '2024-01-02' };
const seedData = [mockItem1, mockItem2];

beforeEach(() => {
  localStorage.clear();
});

describe('getMenuItems', () => {
  it('returns empty array when no data exists', () => {
    expect(getMenuItems()).toEqual([]);
  });

  it('returns parsed items when data exists', () => {
    localStorage.setItem('menuItems', JSON.stringify(seedData));
    expect(getMenuItems()).toEqual(seedData);
  });

  it('returns empty array on corrupted JSON', () => {
    localStorage.setItem('menuItems', 'not-json');
    expect(getMenuItems()).toEqual([]);
  });
});

describe('saveMenuItems', () => {
  it('persists items to localStorage', () => {
    saveMenuItems(seedData);
    const stored = JSON.parse(localStorage.getItem('menuItems'));
    expect(stored).toEqual(seedData);
  });
});

describe('addMenuItem', () => {
  it('adds an item and returns updated list', () => {
    saveMenuItems([mockItem1]);
    const result = addMenuItem(mockItem2);
    expect(result).toHaveLength(2);
    expect(result[1].name).toBe('Item 2');
  });
});

describe('updateMenuItem', () => {
  it('updates an existing item', () => {
    saveMenuItems(seedData);
    const result = updateMenuItem('1', { name: 'Updated Name' });
    const updated = result.find((i) => i.id === '1');
    expect(updated.name).toBe('Updated Name');
    expect(updated.updatedAt).not.toBe('2024-01-01');
  });

  it('does not modify other items', () => {
    saveMenuItems(seedData);
    const result = updateMenuItem('1', { name: 'Updated' });
    expect(result.find((i) => i.id === '2').name).toBe('Item 2');
  });
});

describe('deleteMenuItem', () => {
  it('removes an item by id', () => {
    saveMenuItems(seedData);
    const result = deleteMenuItem('1');
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe('2');
  });
});

describe('seedIfEmpty', () => {
  it('seeds data when localStorage is empty', () => {
    const result = seedIfEmpty(seedData);
    expect(result).toEqual(seedData);
    expect(JSON.parse(localStorage.getItem('menuItems'))).toEqual(seedData);
  });

  it('returns existing data when localStorage has items', () => {
    saveMenuItems([mockItem1]);
    const result = seedIfEmpty(seedData);
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe('Item 1');
  });
});
