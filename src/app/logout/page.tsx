
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function LogoutPage() {
  const router = useRouter();

  useEffect(() => {
    // Simulate logout logic (e.g., clear session, tokens)
    // For now, just redirect to login page after a delay
    const timer = setTimeout(() => {
      router.push('/login');
    }, 2000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Logging Out</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-center text-muted-foreground">You are being logged out. Please wait...</p>
          {/* You can add a spinner icon here */}
        </CardContent>
      </Card>
    </div>
  );
}
