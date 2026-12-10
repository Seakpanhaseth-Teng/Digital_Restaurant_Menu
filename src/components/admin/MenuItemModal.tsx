import { useEffect, useState } from 'react';
import { validateMenuItem } from '@/utils/validation';
import { sanitizeImageUrl } from '@/utils/imageUrl';
import type { MenuFormData, MenuItem } from '@/types';

const EMPTY_FORM: MenuFormData = {
  name: '',
  description: '',
  price: '',
  category: '',
  image: '',
};

export interface MenuItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (formData: MenuFormData, editingItem: MenuItem | null) => void;
  editingItem: MenuItem | null;
}

export default function MenuItemModal({ isOpen, onClose, onSave, editingItem }: MenuItemModalProps) {
  const [formData, setFormData] = useState<MenuFormData>(EMPTY_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (editingItem) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFormData({
        name: editingItem.name || '',
        description: editingItem.description || '',
        price: String(editingItem.price ?? ''),
        category: editingItem.category || '',
        image: editingItem.image || '',
      });
    } else {
      setFormData(EMPTY_FORM);
    }
    setErrors({});
  }, [editingItem, isOpen]);

  if (!isOpen) return null;

  const updateField = (field: keyof MenuFormData, value: string) => {
    setFormData((prev: MenuFormData) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { isValid, errors: validationErrors } = validateMenuItem(formData);
    setErrors(validationErrors as Record<string, string>);

    if (isValid) {
      onSave(formData, editingItem);
    }
  };

  const fieldError = (field: keyof MenuFormData) => {
    const message = errors[String(field)];
    return message ? (
      <p className="mt-1 text-sm text-red-500" role="alert">
        {message}
      </p>
    ) : null;
  };

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        role="button"
        aria-label="Close modal"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onClose();
          }
        }}
      />
      <div
        className="fixed inset-x-4 top-[10%] z-50 mx-auto max-w-md overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl dark:bg-gray-900 animate-scale-in"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <h2 id="modal-title" className="mb-6 text-xl font-bold text-gray-900 dark:text-white font-display">
          {editingItem ? 'Edit Menu Item' : 'Add Menu Item'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Item Name
            </label>
            <input
              id="name"
              type="text"
              placeholder="Item Name"
              value={formData.name}
              onChange={(e) => updateField('name', e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-600 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:placeholder-gray-500 dark:focus:ring-brand-400 focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-brand-400"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? 'name-error' : undefined}
            />
            {fieldError('name')}
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Description
            </label>
            <textarea
              id="description"
              placeholder="Description"
              value={formData.description}
              onChange={(e) => updateField('description', e.target.value)}
              rows={3}
              className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-600 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:placeholder-gray-500 dark:focus:ring-brand-400 focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-brand-400"
              aria-invalid={!!errors.description}
              aria-describedby={errors.description ? 'description-error' : undefined}
            />
            {fieldError('description')}
          </div>

          <div>
            <label htmlFor="price" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Price
            </label>
            <input
              id="price"
              type="number"
              step="0.01"
              min="0"
              placeholder="Price"
              value={formData.price}
              onChange={(e) => updateField('price', e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-600 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:placeholder-gray-500 dark:focus:ring-brand-400 focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-brand-400"
              aria-invalid={!!errors.price}
              aria-describedby={errors.price ? 'price-error' : undefined}
            />
            {fieldError('price')}
          </div>

          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Category
            </label>
            <input
              id="category"
              type="text"
              placeholder="Category"
              value={formData.category}
              onChange={(e) => updateField('category', e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-600 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:placeholder-gray-500 dark:focus:ring-brand-400 focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-brand-400"
              aria-invalid={!!errors.category}
              aria-describedby={errors.category ? 'category-error' : undefined}
            />
            {fieldError('category')}
          </div>

          <div>
            <label htmlFor="image" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Image URL
            </label>
            <input
              id="image"
              type="text"
              placeholder="Image URL"
              value={formData.image}
              onChange={(e) => updateField('image', sanitizeImageUrl(e.target.value))}
              className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-600 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:placeholder-gray-500 dark:focus:ring-brand-400 focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-brand-400"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 rounded-lg bg-brand-600 py-3 font-medium text-white transition-all hover:bg-brand-700 focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 dark:focus-visible:ring-brand-400"
            >
              {editingItem ? 'Update' : 'Save'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-lg border border-gray-300 py-3 font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800 focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 dark:focus-visible:ring-brand-400"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
