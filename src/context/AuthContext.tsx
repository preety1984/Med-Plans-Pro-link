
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
  logoSrc: string | null; 
  isLogoLoading: boolean; 
  login: (userData: User, redirectTo?: string) => void;
  logout: () => void;
  openLoginModal: (path?: string) => void;
  closeLoginModal: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true); 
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
    setIsLoading(false); 

    async function fetchLogo() {
      setIsLogoLoading(true);
      try {
        const result: GenerateLogoOutput = await generateLogo();
        if (result.imageDataUri) {
          setLogoSrc(result.imageDataUri);
        } else if (result.error) {
          console.warn(`AuthContext: Logo generation failed: ${result.error}`);
        }
      } catch (error) {
        console.warn(`AuthContext: Error calling generateLogo:`, error);
      }
      setIsLogoLoading(false);
    }

    if (typeof window !== "undefined") {
        fetchLogo();
    }
  }, []);

  const login = useCallback(async (userData: User, redirectTo?: string) => {
    // Ensure userData contains the isAdmin flag determined by the login source
    const loggedInUser: User = {
        id: userData.id || Date.now().toString(),
        email: userData.email,
        name: userData.name || userData.email.split('@')[0],
        isAdmin: userData.isAdmin, // Use the isAdmin flag from the passed userData
    };

    localStorage.setItem('userSession', JSON.stringify(loggedInUser));
    setUser(loggedInUser);
    setIsLoginModalOpen(false); // Close modal if open
    
    let finalRedirectPath: string;

    if (loggedInUser.isAdmin) {
      // Admin users are redirected to their dashboard,
      // unless they were trying to access a specific page (requestedPath) before logging in.
      finalRedirectPath = requestedPath || '/dashboard';
    } else {
      // Non-admin users:
      // 1. Redirect to a specific page they were trying to access (requestedPath).
      // 2. Else, redirect to the page where they initiated login (redirectTo), if it's not home or auth pages.
      // 3. Else, default to /plans.
      finalRedirectPath = requestedPath || redirectTo || '/plans';
      // If the redirectTo (page where modal was opened) was home, login, or register, 
      // and no specific deeper page was requested, non-admins should go to /plans.
      if (!requestedPath && (finalRedirectPath === '/' || finalRedirectPath === '/login' || finalRedirectPath === '/register')) {
        finalRedirectPath = '/plans';
      }
    }
    
    // General fallback if somehow finalRedirectPath is still an auth page after the logic above
    // This might happen if redirectTo was '/login' and requestedPath was null for an admin.
    if (finalRedirectPath === '/login' || finalRedirectPath === '/register') {
        finalRedirectPath = loggedInUser.isAdmin ? '/dashboard' : '/plans';
    }

    router.push(finalRedirectPath);
    setRequestedPath(null); // Clear the requested path after use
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
    // It's often good to clear requestedPath if modal is closed without login
    // setRequestedPath(null); // Uncomment if this behavior is desired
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
        logoSrc, 
        isLogoLoading 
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
