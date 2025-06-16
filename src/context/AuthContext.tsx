
'use client';

import type React from 'react';
import { createContext, useContext, useState, useEffect, useCallback }
  from 'react';
import { useRouter } from 'next/navigation';
import type { User } from '@/types/user';
import { toast } from '@/hooks/use-toast';
import { generateLogo, type GenerateLogoOutput } from '@/ai/flows/generate-logo-flow'; // Import logo generation

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isLoginModalOpen: boolean;
  logoSrc: string | null; // Added for shared logo
  isLogoLoading: boolean; // Added for logo loading state
  login: (userData: User, redirectTo?: string) => void;
  logout: () => void;
  openLoginModal: (path?: string) => void;
  closeLoginModal: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Removed simulateApiLogin as it's not directly used here after refactor

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true); // Overall auth loading
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [requestedPath, setRequestedPath] = useState<string | null>(null);
  const router = useRouter();

  const [logoSrc, setLogoSrc] = useState<string | null>(null);
  const [isLogoLoading, setIsLogoLoading] = useState<boolean>(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('userSession');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false); // Auth loading finished

    // Fetch logo once
    async function fetchLogo() {
      setIsLogoLoading(true);
      try {
        // Call generateLogo without arguments to use defaults
        const result: GenerateLogoOutput = await generateLogo();
        if (result.imageDataUri) {
          setLogoSrc(result.imageDataUri);
        } else if (result.error) {
          console.warn(`AuthContext: Logo generation failed: ${result.error}`);
          // Keep placeholder if generation fails
        }
      } catch (error) {
        console.warn(`AuthContext: Error calling generateLogo:`, error);
        // Keep placeholder on error
      }
      setIsLogoLoading(false);
    }

    if (typeof window !== "undefined") {
        fetchLogo();
    }
  }, []);

  const login = useCallback(async (userData: User, redirectTo?: string) => {
    const loggedInUser: User = {
        id: userData.id || Date.now().toString(),
        email: userData.email,
        name: userData.name || userData.email.split('@')[0],
        isAdmin: userData.email === 'admin@example.com',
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
    router.push('/login'); // Redirect to login after logout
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
  }, []);

  return (
    <AuthContext.Provider value={{ 
        user, 
        isLoading, 
        login, 
        logout, 
        isLoginModalOpen, 
        openLoginModal, 
        closeLoginModal,
        logoSrc, // Provide logo URI
        isLogoLoading // Provide logo loading state
    }}>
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
