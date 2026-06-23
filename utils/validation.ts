export interface ValidationErrors {
  title?: string;
  description?: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationErrors;
}

export function validateTaskForm(title: string, description: string): ValidationResult {
  const errors: ValidationErrors = {};

  const trimmedTitle = title.trim();
  if (!trimmedTitle) {
    errors.title = 'Title is required';
  } else if (trimmedTitle.length < 3) {
    errors.title = 'Title must be at least 3 characters';
  } else if (trimmedTitle.length > 100) {
    errors.title = 'Title must be under 100 characters';
  }

  const trimmedDescription = description.trim();
  if (trimmedDescription.length > 500) {
    errors.description = 'Description must be under 500 characters';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
