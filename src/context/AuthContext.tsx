
'use client';

import type React from 'react';
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { User } from '@/types/user';
import type { LoginValues } from '@/schemas/loginSchema';
import { generateLogo, type GenerateLogoOutput } from '@/ai/flows/generate-logo-flow';

// Create a mock admin user that will be used across the app
const mockAdminUser: User = {
  id: 'admin-user-id',
  email: 'admin@medicare.com',
  name: 'Admin User',
  role: 'admin',
};

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  logoSrc: string | null; 
  isLogoLoading: boolean;
  login: (values: LoginValues) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(mockAdminUser); // Default to mock admin
  const [isLoading, setIsLoading] = useState(false); // No real loading needed
  const [logoSrc, setLogoSrc] = useState<string | null>(null);
  const [isLogoLoading, setIsLogoLoading] = useState<boolean>(true);

  // Logo Generation (can remain as is)
  useEffect(() => {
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
  
  // Simulated login/logout functions
  const login = async (values: LoginValues) => {
    console.log("Simulated login with:", values);
    setUser(mockAdminUser);
  };
  
  const logout = () => {
    console.log("Simulated logout.");
    // In a no-auth setup, logout doesn't really do anything.
    // We keep the user as admin to maintain access.
    setUser(mockAdminUser); 
  };
  
  return (
    <AuthContext.Provider value={{ 
        user, 
        isLoading, 
        login, 
        logout, 
        logoSrc, 
        isLogoLoading,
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
