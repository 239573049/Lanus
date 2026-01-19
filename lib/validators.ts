/**
 * Form validators
 */

export const validators = {
  email: (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  password: (password: string): boolean => {
    return password.length >= 8;
  },

  username: (username: string): boolean => {
    return username.length >= 3 && username.length <= 20;
  },

  url: (url: string): boolean => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  },
};

export const getValidationError = (field: string, value: string): string | null => {
  switch (field) {
    case 'email':
      return !validators.email(value) ? 'Invalid email address' : null;
    case 'password':
      return !validators.password(value) ? 'Password must be at least 8 characters' : null;
    case 'username':
      return !validators.username(value) ? 'Username must be 3-20 characters' : null;
    default:
      return null;
  }
};
