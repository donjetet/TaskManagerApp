import { validateTaskForm } from './validation';

describe('validateTaskForm', () => {
  it('accepts a normal title with no description', () => {
    expect(validateTaskForm('Buy groceries', '')).toEqual({ isValid: true, errors: {} });
  });

  it.each([
    ['', 'Title is required'],
    ['    ', 'Title is required'],
    ['ab', 'Title must be at least 3 characters'],
    ['x'.repeat(101), 'Title must be under 100 characters'],
  ])('rejects the title %j', (title, message) => {
    const result = validateTaskForm(title, '');
    expect(result.isValid).toBe(false);
    expect(result.errors.title).toBe(message);
  });

  it('measures the title after trimming spaces', () => {
    expect(validateTaskForm('  ab  ', '').errors.title).toBe('Title must be at least 3 characters');
    expect(validateTaskForm('  abc  ', '').isValid).toBe(true);
  });

  it('limits the description to 500 characters', () => {
    expect(validateTaskForm('Valid title', 'x'.repeat(500)).isValid).toBe(true);
    expect(validateTaskForm('Valid title', 'x'.repeat(501)).errors.description).toBe(
      'Description must be under 500 characters',
    );
  });
});
