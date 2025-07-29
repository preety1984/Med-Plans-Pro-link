
'use client';

import type React from 'react';
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { User } from '@/types/user';
import type { LoginValues } from '@/schemas/loginSchema';
import { generateLogo, type GenerateLogoOutput } from '@/ai/flows/generate-logo-flow';
import type { RenewalApplicationDisplay } from '@/types/renewal';
import type { RenewalFormValues } from '@/schemas/renewalFormSchema';

// --- Initial Mock Data ---
const mockApplications: RenewalApplicationDisplay[] = [
    {
        id: "app123",
        policyId: "POL-738921",
        userId: "user1",
        fullName: "John Doe",
        email: "john.doe@example.com",
        address: "123 Main St, Anytown",
        phoneNumber: "555-1234",
        planSelection: "Individual Medical Health Insurance",
        status: "Pending",
        submissionDate: new Date().toLocaleString(),
    },
    {
        id: "app456",
        policyId: "POL-938103",
        userId: "user2",
        fullName: "Jane Smith",
        email: "jane.smith@example.com",
        address: "456 Oak Ave, Otherville",
        phoneNumber: "555-5678",
        planSelection: "Family Floater Health Insurance",
        status: "Approved",
        submissionDate: new Date(Date.now() - 86400000).toLocaleString(), // 1 day ago
    }
];

// --- Context Definition ---
interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  logoSrc: string | null; 
  isLogoLoading: boolean;
  renewalApplications: RenewalApplicationDisplay[];
  addRenewalApplication: (applicationData: RenewalFormValues) => void;
  updateRenewalStatus: (id: string, status: 'Approved' | 'Rejected') => void;
  login: (values: LoginValues) => Promise<User>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// --- Provider Component ---
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [logoSrc, setLogoSrc] = useState<string | null>(null);
  const [isLogoLoading, setIsLogoLoading] = useState<boolean>(true);
  const [renewalApplications, setRenewalApplications] = useState<RenewalApplicationDisplay[]>(mockApplications);

  const fetchUser = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/me');
      if (response.ok) {
        const data = await response.json();
        setUser(data.user);
      } else {
        setUser(null);
      }
    } catch (error) {
      setUser(null);
      console.error("Failed to fetch user", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  useEffect(() => {
    // Temporarily disable AI logo generation to prevent API key errors.
    setIsLogoLoading(false);
    // async function fetchLogo() {
    //   setIsLogoLoading(true);
    //   try {
    //     const result: GenerateLogoOutput = await generateLogo();
    //     if (result.imageDataUri) {
    //       setLogoSrc(result.imageDataUri);
    //     } else if (result.error) {
    //       console.warn(`AuthContext: Logo generation failed: ${result.error}`);
    //     }
    //   } catch (error) {
    //     console.warn(`AuthContext: Error calling generateLogo:`, error);
    //   }
    //   setIsLogoLoading(false);
    // }
    // if (typeof window !== "undefined") {
    //     fetchLogo();
    // }
  }, []);
  
  const login = async (values: LoginValues): Promise<User> => {
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values),
    });

    if (!response.ok) {
      // Check if the response is JSON before trying to parse it
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.indexOf('application/json') !== -1) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Login failed');
      } else {
        // Handle non-JSON responses (like HTML error pages)
        throw new Error('An unexpected error occurred on the server.');
      }
    }

    const data = await response.json();
    setUser(data.user);
    return data.user;
  };
  
  const logout = async () => {
    try {
      await fetch('/api/logout', { method: 'POST' });
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setUser(null);
    }
  };
  
  const addRenewalApplication = useCallback((applicationData: RenewalFormValues) => {
    const newPolicyId = `POL-${Math.floor(100000 + Math.random() * 900000)}`;
    const newApplication: RenewalApplicationDisplay = {
      id: `app${new Date().getTime()}`,
      policyId: newPolicyId,
      userId: user?.id || 'guest-user',
      ...applicationData,
      status: 'Pending',
      submissionDate: new Date().toLocaleString(),
    };
    setRenewalApplications(prev => [newApplication, ...prev]);
  }, [user]);

  const updateRenewalStatus = useCallback((id: string, status: 'Approved' | 'Rejected') => {
    setRenewalApplications(apps => apps.map(app => app.id === id ? { ...app, status } : app));
  }, []);

  return (
    <AuthContext.Provider value={{ 
        user, 
        isLoading, 
        login, 
        logout, 
        logoSrc, 
        isLogoLoading,
        renewalApplications,
        addRenewalApplication,
        updateRenewalStatus,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

// --- Hook for using context ---
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
