import type { MenuFormData, ValidationResult, ValidationErrors } from '../types';

export function validateMenuItem(formData: MenuFormData): ValidationResult {
  const errors: ValidationErrors = {};

  if (!formData.name || typeof formData.name !== 'string' || !formData.name.trim()) {
    errors.name = 'Name is required';
  }

  if (!formData.description || typeof formData.description !== 'string' || !formData.description.trim()) {
    errors.description = 'Description is required';
  }

  if (!formData.price || Number(formData.price) <= 0) {
    errors.price = 'Price must be greater than 0';
  }

  if (!formData.category || typeof formData.category !== 'string' || !formData.category.trim()) {
    errors.category = 'Category is required';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
