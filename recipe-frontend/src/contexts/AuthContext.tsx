// contexts/AuthContext.tsx
import React, { createContext, useContext, useEffect, useState } from 'react';

interface AuthContextType {
  isLoggedIn: boolean;
  token: string | null;
  setToken: (token: string | null) => void;
  logout: () => void; // Add logout function here
}

const AuthContext = createContext<AuthContextType>({
  isLoggedIn: false,
  token: null,
  setToken: () => {},
  logout: () => {},  // Default empty function
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const storedToken = localStorage.getItem('access_token');
    if (storedToken) {
      setToken(storedToken);
    }
  }, []);

  // Logout function to clear the token and localStorage
  const logout = () => {
    localStorage.removeItem('access_token');
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn: !!token, token, setToken, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
