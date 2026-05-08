/**
 * URL query parameter utilities - standalone module without store imports
 * to avoid circular dependencies.
 */

export const getQueryParams = (param: string): string | undefined => {
  if (typeof window === 'undefined') return undefined;
  const queryString = new URLSearchParams(window.location.search);
  return queryString.get(param) ?? undefined;
};
