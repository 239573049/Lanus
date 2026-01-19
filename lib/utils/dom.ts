/**
 * Prevent default event behavior
 */
export const preventDefault = (e: Event): void => {
  e.preventDefault();
};

/**
 * Stop event propagation
 */
export const stopPropagation = (e: Event): void => {
  e.stopPropagation();
};

/**
 * Prevent default and stop propagation
 */
export const preventDefaultAndStopPropagation = (e: Event): void => {
  e.preventDefault();
  e.stopPropagation();
};

/**
 * Download blob as file
 */
export const downloadBlob = (blob: Blob, filename: string): void => {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

/**
 * Check if element is in viewport
 */
export const isInViewport = (element: Element): boolean => {
  const rect = element.getBoundingClientRect();
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  );
};
