const TOKEN_KEY = "token";

/** Save token */
export const setToken = (token) => {
  localStorage.setItem(TOKEN_KEY, token);
};

/** Get token */
export const getToken = () => {
  return localStorage.getItem(TOKEN_KEY);
};

/** Remove token */
export const removeToken = () => {
  localStorage.removeItem(TOKEN_KEY);
};

/** Check if user is authenticated */
export const isAuthenticated = () => {
  return !!localStorage.getItem(TOKEN_KEY);
};
