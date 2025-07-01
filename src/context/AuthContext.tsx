
'use client';

import type React from 'react';
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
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
  login: (values: LoginValues) => Promise<User>;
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
    if (!isFirebaseConfigured || !auth) return;
    signOut(auth).then(() => {
      localStorage.removeItem('userSession');
      setUser(null);
      router.push('/login'); 
      toast({ title: "Logged Out", description: "You have been successfully logged out." });
    });
  }, [router, auth]);


  // Auth State Management
  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
        setIsLoading(false);
        return;
    };

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser: FirebaseAuthUser | null) => {
      setIsLoading(true);
      if (firebaseUser) {
        // User is logged in, fetch their profile from Firestore
        try {
          const userDocRef = doc(db, "users", firebaseUser.uid);
          const userDoc = await getDoc(userDocRef);
          if (userDoc.exists()) {
            const userData = userDoc.data() as User;
            setUser({ ...userData, id: firebaseUser.uid }); // Ensure UID is set
            localStorage.setItem('userSession', JSON.stringify({ ...userData, id: firebaseUser.uid }));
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
  }, [isFirebaseConfigured, auth, db, logout]);

  const login = useCallback(async (values: LoginValues): Promise<User> => {
    if (!isFirebaseConfigured) {
      // Simulate login for development without Firebase credentials
      const loggedInUser: User = {
        id: Date.now().toString(),
        email: values.email,
        name: values.email.split('@')[0],
        isAdmin: values.email === 'admin@example.com',
      };
      localStorage.setItem('userSession', JSON.stringify(loggedInUser));
      setUser(loggedInUser);
      toast({ title: "Login Successful (Simulated)", description: "Redirecting..." });
      return loggedInUser;
    }

    if (!auth || !db) {
        toast({ title: "Authentication service not available.", variant: "destructive" });
        throw new Error("Firebase not initialized");
    }

    try {
      const userCredential = await signInWithEmailAndPassword(auth, values.email, values.password);
      const firebaseUser = userCredential.user;

      // Fetch user profile from Firestore to check for admin status
      const userDocRef = doc(db, "users", firebaseUser.uid);
      const userDoc = await getDoc(userDocRef);

      if (!userDoc.exists()) {
        await signOut(auth);
        throw new Error("User profile does not exist in the database.");
      }
      
      const userData = userDoc.data() as User;
      const userWithId = { ...userData, id: firebaseUser.uid };

      setUser(userWithId);
      localStorage.setItem('userSession', JSON.stringify(userWithId));
      
      toast({
        title: "Login Successful",
        description: "Redirecting...",
        variant: "default",
      });

      return userWithId;
      
    } catch (error: any) {
      const errorCode = error.code;
      let errorMessage = "An unknown error occurred.";
      if (errorCode === 'auth/invalid-credential' || errorCode === 'auth/user-not-found' || errorCode === 'auth/wrong-password') {
          errorMessage = "Invalid email or password. Please try again.";
      } else if (errorCode === 'auth/too-many-requests') {
          errorMessage = "Access to this account has been temporarily disabled due to many failed login attempts. You can immediately restore it by resetting your password or you can try again later.";
      } else {
          errorMessage = error.message;
      }
      
      toast({
        title: "Login Failed",
        description: errorMessage,
        variant: "destructive",
      });
      throw error;
    }
  }, [isFirebaseConfigured, auth, db]);


  // Redirection after login
  useEffect(() => {
    if (!isFirebaseConfigured || isLoading) return;

    if (user && (router.pathname === '/login' || router.pathname === '/register' || requestedPath)) {
        let finalRedirectPath: string;

        if (user.isAdmin) {
          finalRedirectPath = requestedPath || '/dashboard';
        } else {
          finalRedirectPath = requestedPath || '/plans';
        }

        router.push(finalRedirectPath);
        setRequestedPath(null); // Clear the requested path after use
    }
  }, [user, isLoading, isFirebaseConfigured, router, requestedPath]);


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
