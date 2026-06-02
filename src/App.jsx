import { useEffect, useState } from 'react';
import useLocalStorage from './hooks/useLocalStorage';
import seedMenu from './data/seedMenu';
import Header from './components/Header';
import CategoryTabs from './components/CategoryTabs';
import MenuCard from './components/MenuCard';
import EmptyState from './components/EmptyState';
import AdminToolbar from './components/admin/AdminToolbar';
import MenuItemModal from './components/admin/MenuItemModal';
import SettingsDrawer from './components/admin/SettingsDrawer';

export default function App() {
  const [menuItems, setMenuItems] = useLocalStorage('menuItems', seedMenu);
  const [darkMode, setDarkMode] = useLocalStorage('darkMode', false);
  const [isAdminMode, setIsAdminMode] = useLocalStorage('isAdminMode', false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const categories = [...new Set(menuItems.map((item) => item.category))].sort();

  const filteredItems =
    activeCategory === 'All'
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  const handleSaveItem = (formData) => {
    const now = new Date().toISOString();
    if (editingItem) {
      setMenuItems((prev) =>
        prev.map((item) =>
          item.id === editingItem.id
            ? { ...item, ...formData, updatedAt: now }
            : item
        )
      );
    } else {
      const newItem = {
        ...formData,
        id: crypto.randomUUID(),
        createdAt: now,
        updatedAt: now,
      };
      setMenuItems((prev) => [...prev, newItem]);
    }
    setIsModalOpen(false);
    setEditingItem(null);
  };

  const handleDeleteItem = (id) => {
    setMenuItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleToggleDarkMode = () => setDarkMode((prev) => !prev);
  const handleToggleAdminMode = () => setIsAdminMode((prev) => !prev);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Header
        onOpenSettings={() => setIsSettingsOpen(true)}
        onToggleAdmin={handleToggleAdminMode}
        isAdminMode={isAdminMode}
      />

      <main className="pb-24">
        {isAdminMode && (
          <AdminToolbar
            onAddItem={() => {
              setEditingItem(null);
              setIsModalOpen(true);
            }}
          />
        )}

        <CategoryTabs
          categories={['All', ...categories]}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        {filteredItems.length > 0 ? (
          <div className="grid gap-4 px-4 pb-8 pt-2 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => (
              <MenuCard
                key={item.id}
                item={item}
                isAdmin={isAdminMode}
                onEdit={(item) => {
                  setEditingItem(item);
                  setIsModalOpen(true);
                }}
                onDelete={(id) => handleDeleteItem(id)}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No items found"
            description={
              activeCategory === 'All'
                ? 'Your menu is empty. Add some items to get started.'
                : `No items in "${activeCategory}". Try a different category.`
            }
            actionLabel={isAdminMode && activeCategory === 'All' ? 'Add New Item' : undefined}
            onAction={
              isAdminMode && activeCategory === 'All'
                ? () => {
                    setEditingItem(null);
                    setIsModalOpen(true);
                  }
                : undefined
            }
          />
        )}
      </main>

      <MenuItemModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingItem(null);
        }}
        onSave={handleSaveItem}
        editingItem={editingItem}
      />

      <SettingsDrawer
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        darkMode={darkMode}
        setDarkMode={handleToggleDarkMode}
        isAdminMode={isAdminMode}
        setIsAdminMode={handleToggleAdminMode}
      />
    </div>
  );
}
