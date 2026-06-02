const STORAGE_KEY = 'menuItems';

export function getMenuItems() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveMenuItems(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    /* localStorage full — silently ignore */
  }
}

export function addMenuItem(item) {
  const items = getMenuItems();
  const updated = [...items, item];
  saveMenuItems(updated);
  return updated;
}

export function updateMenuItem(id, updates) {
  const items = getMenuItems();
  const updated = items.map((item) =>
    item.id === id ? { ...item, ...updates, updatedAt: new Date().toISOString() } : item
  );
  saveMenuItems(updated);
  return updated;
}

export function deleteMenuItem(id) {
  const items = getMenuItems();
  const updated = items.filter((item) => item.id !== id);
  saveMenuItems(updated);
  return updated;
}

export function seedIfEmpty(seedData) {
  const items = getMenuItems();
  if (items.length === 0) {
    saveMenuItems(seedData);
    return seedData;
  }
  return items;
}
