
'use client';

import type React from 'react';
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import type { User } from '@/types/user';
import type { LoginValues } from '@/schemas/loginSchema';
import { toast } from '@/hooks/use-toast';
import { generateLogo, type GenerateLogoOutput } from '@/ai/flows/generate-logo-flow';

import { auth, db, isFirebaseConfigured } from '@/lib/firebase';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, type User as FirebaseAuthUser } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';


interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isLoginModalOpen: boolean;
  logoSrc: string | null; 
  isLogoLoading: boolean;
  isFirebaseConfigured: boolean;
  login: (values: LoginValues) => Promise<void>;
  logout: () => void;
  openLoginModal: (path?: string) => void;
  closeLoginModal: () => void;
  requestedPath: string | null;
  clearRequestedPath: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true); 
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [requestedPath, setRequestedPath] = useState<string | null>(null);
  const router = useRouter();
  const pathname = usePathname();

  const [logoSrc, setLogoSrc] = useState<string | null>(null);
  const [isLogoLoading, setIsLogoLoading] = useState<boolean>(true);

  // Logo Generation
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

  const logout = useCallback(() => {
    // Also clear the temporary admin user
    setUser(null);
    localStorage.removeItem('userSession');
    
    if (!isFirebaseConfigured) {
        router.push('/login');
        return;
    }
    signOut(auth).then(() => {
      router.push('/login'); 
      toast({ title: "Logged Out", description: "You have been successfully logged out." });
    }).catch(error => {
        console.error("Error signing out: ", error);
        toast({ title: "Logout Failed", description: "An error occurred while logging out.", variant: "destructive" });
    });
  }, [router]);


  // Auth State Management
  useEffect(() => {
    // If a temporary admin session exists, don't run the firebase listener
    const session = localStorage.getItem('userSession');
    if(session){
        const potentialUser = JSON.parse(session);
        if(potentialUser.id === 'offline-admin'){
            setUser(potentialUser);
            setIsLoading(false);
            return;
        }
    }


    if (!isFirebaseConfigured) {
        setIsLoading(false);
        return;
    };

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser: FirebaseAuthUser | null) => {
      setIsLoading(true);
      if (firebaseUser) {
        try {
          const userDocRef = doc(db, "users", firebaseUser.uid);
          const userDoc = await getDoc(userDocRef);
          if (userDoc.exists()) {
            const userData = userDoc.data() as Omit<User, 'id'>;
            const fullUser: User = { ...userData, id: firebaseUser.uid };
            setUser(fullUser);
            localStorage.setItem('userSession', JSON.stringify(fullUser));
            
            const redirectPath = requestedPath || (fullUser.role === 'admin' ? '/dashboard' : '/plans');
            if(pathname === '/login' || pathname === '/register' || requestedPath) {
                router.push(redirectPath);
                setRequestedPath(null);
            }

          } else {
            console.warn(`No Firestore document found for user ${firebaseUser.uid}. Logging out.`);
            logout();
          }
        } catch (error) {
          console.error("Error fetching user document from Firestore:", error);
          logout();
        }
      } else {
        setUser(null);
        localStorage.removeItem('userSession');
      }
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, [logout, router, requestedPath, pathname]);

  const login = useCallback(async (values: LoginValues): Promise<void> => {
    // --- TEMPORARY OFFLINE ADMIN LOGIN ---
    // This is an insecure backdoor for development when Firebase credentials are not working.
    // It should be removed before deploying the application.
    if (values.email === 'admin@example.com' && values.password === 'admin1234') {
        const offlineAdmin: User = {
            id: 'offline-admin',
            email: 'admin@example.com',
            name: 'Offline Admin',
            role: 'admin',
        };
        setUser(offlineAdmin);
        localStorage.setItem('userSession', JSON.stringify(offlineAdmin));
        toast({
            title: "Offline Admin Login",
            description: "You have been logged in with temporary admin credentials.",
            variant: "default",
        });
        router.push('/dashboard');
        return;
    }
    // --- END OF TEMPORARY LOGIN ---


    if (!isFirebaseConfigured) {
      toast({
        title: "Login Unavailable",
        description: "Firebase is not configured. Please add your credentials to the .env file.",
        variant: "destructive",
      });
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, values.email, values.password);
      // onAuthStateChanged will handle setting user state and redirection.
      toast({
        title: "Login Successful",
        description: "Redirecting...",
        variant: "default",
      });
      
    } catch (error: any) {
      const errorCode = error.code;
      let errorMessage = "An unknown error occurred.";
      if (errorCode === 'auth/invalid-credential' || errorCode === 'auth/user-not-found' || errorCode === 'auth/wrong-password') {
          errorMessage = "Invalid email or password. Please try again.";
      } else if (errorCode === 'auth/too-many-requests') {
          errorMessage = "Access to this account has been temporarily disabled due to many failed login attempts. You can immediately restore it by resetting your password or you can try again later.";
      } else {
          errorMessage = "An unexpected error occurred. Please check the console for details.";
          console.error("Login Error:", error)
      }
      
      toast({
        title: "Login Failed",
        description: errorMessage,
        variant: "destructive",
      });
      throw new Error(errorMessage);
    }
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
  
  const clearRequestedPath = useCallback(() => {
    setRequestedPath(null);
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
        isLogoLoading,
        isFirebaseConfigured,
        requestedPath,
        clearRequestedPath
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
