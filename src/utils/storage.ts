import type { MenuItem } from '../types';

const STORAGE_KEY = 'menuItems';

export function getMenuItems(): MenuItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveMenuItems(items: MenuItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    /* localStorage full — silently ignore */
  }
}

export function addMenuItem(item: MenuItem): MenuItem[] {
  const items = getMenuItems();
  const updated = [...items, item];
  saveMenuItems(updated);
  return updated;
}

export function updateMenuItem(id: string, updates: Partial<MenuItem>): MenuItem[] {
  const items = getMenuItems();
  const updated = items.map((item) =>
    item.id === id ? { ...item, ...updates, updatedAt: new Date().toISOString() } : item
  );
  saveMenuItems(updated);
  return updated;
}

export function deleteMenuItem(id: string): MenuItem[] {
  const items = getMenuItems();
  const updated = items.filter((item) => item.id !== id);
  saveMenuItems(updated);
  return updated;
}

export function seedIfEmpty(seedData: MenuItem[]): MenuItem[] {
  const items = getMenuItems();
  if (items.length === 0) {
    saveMenuItems(seedData);
    return seedData;
  }
  return items;
}
