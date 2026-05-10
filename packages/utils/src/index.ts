/**
 * Shared Utility Helper logic
 */

export const formatScore = (val: number | string) => {
  return val.toString().toUpperCase();
};

export const isValidEmail = (email: string): boolean => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};
