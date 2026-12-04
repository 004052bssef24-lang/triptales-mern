import { createContext, useState, useEffect } from 'react';
import { TOKEN_KEY, USER_KEY } from '../constants';
import { getMe } from '../services/api';

export const AuthContext = createContext(null);

const readUser = () => {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY));
  } catch {
    return null;
  }
};

// Shares the logged-in user and token with the whole app
export function AuthProvider({ children }) {
  const [user, setUser] = useState(readUser);
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));

  // Save token + user in localStorage so a refresh keeps the user logged in
  const login = (data) => {
    const { token: newToken, ...profile } = data;
    localStorage.setItem(TOKEN_KEY, newToken);
    localStorage.setItem(USER_KEY, JSON.stringify(profile));
    setToken(newToken);
    setUser(profile);
  };

  // Logout clears everything
  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setToken(null);
    setUser(null);
  };

  // On first load, check the saved token is still valid
  useEffect(() => {
    if (!token) return;
    getMe().catch((err) => {
      if (err.response?.status === 401) logout();
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const value = { user, token, isAdmin: user?.role === 'admin', login, logout };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
