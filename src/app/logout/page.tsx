
'use client';

import { useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '@/context/AuthContext';

export default function LogoutPage() {
  const { logout } = useAuth();

  useEffect(() => {
    logout();
  }, [logout]);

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
