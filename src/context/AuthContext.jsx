import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

// Daftar email yang diizinkan (MVP Hardcoded)
const ALLOWED_EMAILS = [
  'admin@launcpak.com',
  'user@launcpak.com'
];

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userEmail, setUserEmail] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Cek localStorage saat pertama kali dimuat
    const savedEmail = localStorage.getItem('launcpak_user_email');
    if (savedEmail && ALLOWED_EMAILS.includes(savedEmail)) {
      setIsAuthenticated(true);
      setUserEmail(savedEmail);
    }
    setIsLoading(false);
  }, []);

  const login = (email) => {
    const isAllowed = ALLOWED_EMAILS.includes(email.toLowerCase());
    
    if (isAllowed) {
      setIsAuthenticated(true);
      setUserEmail(email.toLowerCase());
      localStorage.setItem('launcpak_user_email', email.toLowerCase());
      return { success: true };
    }
    
    return { 
      success: false, 
      message: 'Email tidak terdaftar atau akses Anda ditolak. Silakan hubungi admin.' 
    };
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUserEmail(null);
    localStorage.removeItem('launcpak_user_email');
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, userEmail, login, logout, isLoading, ALLOWED_EMAILS }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
