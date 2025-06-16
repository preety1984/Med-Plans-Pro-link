
'use client';

import type React from 'react';
import { createContext, useContext, useState, useEffect, useCallback }
  from 'react';
import { useRouter } from 'next/navigation';
import type { User } from '@/types/user';
import { toast } from '@/hooks/use-toast';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isLoginModalOpen: boolean;
  login: (userData: User, redirectTo?: string) => void;
  logout: () => void;
  openLoginModal: (path?: string) => void;
  closeLoginModal: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const simulateApiLogin = async (email: string): Promise<User> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  // Simulate admin role for a specific email for demonstration
  const isAdmin = email === 'admin@example.com';
  return {
    id: Date.now().toString(),
    email: email,
    name: email.split('@')[0],
    isAdmin: isAdmin,
  };
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [requestedPath, setRequestedPath] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const storedUser = localStorage.getItem('userSession');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = useCallback(async (userData: User, redirectTo?: string) => {
    // In a real app, userData might come from an API response
    // For now, we'll use the structure from the modal login
    const loggedInUser: User = {
        id: userData.id || Date.now().toString(), // Ensure ID
        email: userData.email,
        name: userData.name || userData.email.split('@')[0], // Ensure name
        isAdmin: userData.email === 'admin@example.com', // Example admin logic
    };

    localStorage.setItem('userSession', JSON.stringify(loggedInUser));
    setUser(loggedInUser);
    setIsLoginModalOpen(false);
    
    const finalRedirectPath = redirectTo || requestedPath || (loggedInUser.isAdmin ? '/dashboard' : '/plans');
    router.push(finalRedirectPath);
    setRequestedPath(null);
  }, [router, requestedPath]);


  const logout = useCallback(() => {
    localStorage.removeItem('userSession');
    setUser(null);
    router.push('/login');
    toast({ title: "Logged Out", description: "You have been successfully logged out." });
  }, [router]);

  const openLoginModal = useCallback((path?: string) => {
    if (path) {
      setRequestedPath(path);
    }
    setIsLoginModalOpen(true);
  }, []);

  const closeLoginModal = useCallback(() => {
    setIsLoginModalOpen(false);
    // Optional: Clear requestedPath if modal is closed without logging in
    // setRequestedPath(null); 
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout, isLoginModalOpen, openLoginModal, closeLoginModal }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
