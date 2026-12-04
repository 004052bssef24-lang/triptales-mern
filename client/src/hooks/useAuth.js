import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

// Custom hook: const { user, token, isAdmin, login, logout } = useAuth();
export default function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
