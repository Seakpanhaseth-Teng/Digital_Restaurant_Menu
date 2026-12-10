import { useCallback, useMemo, useState } from 'react';
import useLocalStorage from './useLocalStorage';
import seedMenu from '../data/seedMenu';
import type { MenuItem, MenuFormData, MenuActions, MenuState, Category } from '@/types';

export function useMenuItems(): MenuState & MenuActions {
  const [menuItems, setMenuItems] = useLocalStorage<MenuItem[]>('menuItems', seedMenu);
  const [activeCategory, setActiveCategoryState] = useState<Category>('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);

  const categories = useMemo(
    () => [...new Set(menuItems.map((item) => item.category))].sort(),
    [menuItems]
  );

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return menuItems;
    return menuItems.filter((item) => item.category === activeCategory);
  }, [menuItems, activeCategory]);

  const saveItem = useCallback(
    (formData: MenuFormData, editing: MenuItem | null) => {
      const now = new Date().toISOString();
      if (editing) {
        setMenuItems((prev: MenuItem[]) =>
          prev.map((item: MenuItem) =>
            item.id === editing.id
              ? { ...item, ...formData, updatedAt: now, price: Number(formData.price) }
              : item
          )
        );
      } else {
        const newItem: MenuItem = {
          ...formData,
          id: crypto.randomUUID(),
          createdAt: now,
          updatedAt: now,
          price: Number(formData.price),
        };
        setMenuItems((prev: MenuItem[]) => [...prev, newItem]);
      }
      setIsModalOpen(false);
      setEditingItem(null);
    },
    [setMenuItems]
  );

  const deleteItem = useCallback((id: string) => {
    setMenuItems((prev: MenuItem[]) => prev.filter((item: MenuItem) => item.id !== id));
  }, [setMenuItems]);

  return {
    items: menuItems,
    filteredItems,
    categories,
    activeCategory,
    setActiveCategory: setActiveCategoryState,
    isModalOpen,
    setIsModalOpen,
    editingItem,
    setEditingItem,
    saveItem,
    deleteItem,
  };
}
