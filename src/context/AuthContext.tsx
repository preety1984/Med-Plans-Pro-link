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
import { collection, doc, getDoc, query, where, getDocs } from 'firebase/firestore';


interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isLoginModalOpen: boolean;
  logoSrc: string | null; 
  isLogoLoading: boolean; 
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
    if (!isFirebaseConfigured) {
        setUser(null);
        localStorage.removeItem('userSession');
        router.push('/login');
        return;
    }
    signOut(auth).then(() => {
      localStorage.removeItem('userSession');
      setUser(null);
      router.push('/login'); 
      toast({ title: "Logged Out", description: "You have been successfully logged out." });
    }).catch(error => {
        console.error("Error signing out: ", error);
        toast({ title: "Logout Failed", description: "An error occurred while logging out.", variant: "destructive" });
    });
  }, [router]);


  // Auth State Management
  useEffect(() => {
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
            const userData = userDoc.data() as User;
            const fullUser = { ...userData, id: firebaseUser.uid };
            setUser(fullUser);
            localStorage.setItem('userSession', JSON.stringify(fullUser));
            
            // Handle redirection immediately after user state is set
            const redirectPath = requestedPath || (fullUser.isAdmin ? '/dashboard' : '/plans');
            if(pathname === '/login' || pathname === '/register' || requestedPath) {
                router.push(redirectPath);
                setRequestedPath(null); // Clear path after redirect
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
    if (!isFirebaseConfigured) {
      toast({
        title: "Feature Unavailable",
        description: "Login is currently disabled because Firebase is not configured.",
        variant: "destructive",
      });
      return;
    }

    try {
      let userEmail = values.identifier;

      // Check if identifier is likely an email or a username
      if (!/^\S+@\S+\.\S+$/.test(values.identifier)) {
          // Assume it's a username, query Firestore for the email
          const usersRef = collection(db, 'users');
          const q = query(usersRef, where('username', '==', values.identifier));
          const querySnapshot = await getDocs(q);
          
          if (querySnapshot.empty) {
              toast({ title: "Login Failed", description: "Invalid username or password.", variant: "destructive" });
              return;
          }
          // Assuming username is unique, take the first result
          const userDoc = querySnapshot.docs[0];
          userEmail = userDoc.data().email;

          if (!userEmail) {
            toast({ title: "Login Failed", description: "Could not find email associated with username.", variant: "destructive" });
            return;
          }
      }

      await signInWithEmailAndPassword(auth, userEmail, values.password);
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
          errorMessage = "Invalid username/email or password. Please try again.";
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
    }
  }, []);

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
