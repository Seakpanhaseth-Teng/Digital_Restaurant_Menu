import { useState, useEffect } from 'react';
import { useMenuItems } from '@/hooks/useMenuItems';
import { useTheme } from '@/hooks/useTheme';
import { useAdminMode } from '@/hooks/useAdminMode';
import Header from '@/components/Header';
import CategoryTabs from '@/components/CategoryTabs';
import MenuCard from '@/components/MenuCard';
import EmptyState from '@/components/EmptyState';
import AdminToolbar from '@/components/admin/AdminToolbar';
import MenuItemModal from '@/components/admin/MenuItemModal';
import SettingsDrawer from '@/components/admin/SettingsDrawer';
import AdminLogin from '@/components/admin/AdminLogin';
import AdminPinSetup from '@/components/admin/AdminPinSetup';
import type { MenuItem, MenuFormData } from '@/types';

export default function App() {
  const {
    filteredItems,
    categories,
    activeCategory,
    setActiveCategory,
    isModalOpen,
    setIsModalOpen,
    editingItem,
    setEditingItem,
    saveItem,
    deleteItem,
  } = useMenuItems();

  const { darkMode, toggleDarkMode } = useTheme();
  const {
    isAdminMode,
    pinSetupRequired,
    logout,
  } = useAdminMode();

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [showAdminAuth, setShowAdminAuth] = useState(false);
  const [showAdminSetup, setShowAdminSetup] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const handleSaveItem = (formData: MenuFormData, editing: MenuItem | null) => {
    saveItem(formData, editing);
  };

  const handleDeleteItem = (id: string) => {
    deleteItem(id);
  };

  const handleOpenAdminLogin = () => {
    setShowAdminAuth(true);
  };

  const handleOpenAdminSetup = () => {
    setShowAdminSetup(true);
  };

  const handleAdminLogin = () => {
    setShowAdminAuth(false);
  };

  const handleAdminSetupComplete = () => {
    setShowAdminSetup(false);
  };

  return (
    <div className="min-h-screen bg-brand-50 dark:bg-gray-950 text-gray-900 dark:text-white">
      {/* Skip to content link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-brand-600 focus:text-white focus:rounded-lg"
      >
        Skip to content
      </a>

      <Header
        onOpenSettings={() => setIsSettingsOpen(true)}
        isAdminMode={isAdminMode}
        pinSetupRequired={pinSetupRequired}
        onOpenAdminLogin={handleOpenAdminLogin}
        onOpenAdminSetup={handleOpenAdminSetup}
        onLogout={logout}
      />

      <main id="main-content" className="pb-24">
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
            {filteredItems.map((item: MenuItem) => (
              <MenuCard
                key={item.id}
                item={item}
                isAdmin={isAdminMode}
                onEdit={(item: MenuItem) => {
                  setEditingItem(item);
                  setIsModalOpen(true);
                }}
                onDelete={handleDeleteItem}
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

      {showAdminAuth && (
        <AdminLogin
          onLogin={handleAdminLogin}
          onSetup={() => {
            setShowAdminAuth(false);
            setShowAdminSetup(true);
          }}
        />
      )}

      {showAdminSetup && (
        <AdminPinSetup onComplete={handleAdminSetupComplete} />
      )}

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
        setDarkMode={toggleDarkMode}
      />
    </div>
  );
}
