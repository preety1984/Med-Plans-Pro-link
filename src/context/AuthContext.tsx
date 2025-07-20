
'use client';

import type React from 'react';
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { User } from '@/types/user';
import type { LoginValues } from '@/schemas/loginSchema';
import { generateLogo, type GenerateLogoOutput } from '@/ai/flows/generate-logo-flow';
import type { RenewalApplicationDisplay } from '@/types/renewal';
import type { RenewalFormValues } from '@/schemas/renewalFormSchema';

// --- Initial Mock Data ---
const mockAdminUser: User = {
  id: 'admin-user-id',
  email: 'admin@medicare.com',
  name: 'Admin User',
  role: 'admin',
};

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
  login: (values: LoginValues) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// --- Provider Component ---
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [logoSrc, setLogoSrc] = useState<string | null>(null);
  const [isLogoLoading, setIsLogoLoading] = useState<boolean>(true);
  const [renewalApplications, setRenewalApplications] = useState<RenewalApplicationDisplay[]>(mockApplications);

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
  
  const login = async (values: LoginValues) => {
    console.log("Simulated login with:", values);
    // In a real app, you would validate credentials here.
    // For this demo, we'll log in the mock admin user.
    setUser(mockAdminUser);
  };
  
  const logout = () => {
    console.log("Simulated logout.");
    setUser(null); 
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
