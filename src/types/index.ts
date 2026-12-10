export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  createdAt: string;
  updatedAt: string;
}

export interface MenuFormData {
  name: string;
  description: string;
  price: string;
  category: string;
  image: string;
}

export interface ValidationErrors {
  name?: string;
  description?: string;
  price?: string;
  category?: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationErrors;
}

export type Category = string;

export interface MenuActions {
  saveItem: (formData: MenuFormData, editingItem: MenuItem | null) => void;
  deleteItem: (id: string) => void;
}

export interface MenuState {
  items: MenuItem[];
  filteredItems: MenuItem[];
  categories: Category[];
  activeCategory: Category;
  setActiveCategory: (category: Category) => void;
  isModalOpen: boolean;
  setIsModalOpen: (open: boolean) => void;
  editingItem: MenuItem | null;
  setEditingItem: (item: MenuItem | null) => void;
}
