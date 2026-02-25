import { createContext, useContext, useState, useEffect } from 'react';

// Create authentication context
const AuthContext = createContext(null);

// Auth provider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Check if user is logged in on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
    setIsLoading(false);
  }, []);

  // Login function
  const login = (email, password) => {
    // Demo login logic
    if (email === 'admin@cozynest.com' && password === 'admin') {
      const adminUser = {
        id: '1',
        fullname: 'Admin',
        email: 'admin@cozynest.com',
        role: 'admin',
      };
      setUser(adminUser);
      setIsAuthenticated(true);
      localStorage.setItem('user', JSON.stringify(adminUser));
      return { success: true, role: 'admin' };
    }
    
    // Regular user login (any email/password works for demo)
    const regularUser = {
      id: '2',
      fullname: email.split('@')[0],
      email: email,
      role: 'user',
    };
    setUser(regularUser);
    setIsAuthenticated(true);
    localStorage.setItem('user', JSON.stringify(regularUser));
    return { success: true, role: 'user' };
  };

  // Register function
  const register = (fullname, email, password) => {
    const newUser = {
      id: Date.now().toString(),
      fullname,
      email,
      role: 'user',
    };
    setUser(newUser);
    setIsAuthenticated(true);
    localStorage.setItem('user', JSON.stringify(newUser));
    return { success: true };
  };

  // Logout function
  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('user');
  };

  const value = {
    user,
    isAuthenticated,
    isLoading,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Custom hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
