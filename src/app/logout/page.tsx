
'use client';

import { useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

export default function LogoutPage() {
    const { logout } = useAuth();
    const router = useRouter();

    useEffect(() => {
        logout();
        // The logout function in AuthContext should handle redirection.
        // This is a fallback in case the context redirection fails or for direct navigation.
        router.push('/login'); 
    }, [logout, router]);

    return (
        <div className="flex h-screen items-center justify-center bg-black text-white">
            <p>Logging out...</p>
        </div>
    );
}
