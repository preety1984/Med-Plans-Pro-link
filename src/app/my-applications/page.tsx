
'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/context/AuthContext';
import { db, isFirebaseConfigured } from '@/lib/firebase';
import { collection, query, where, onSnapshot, orderBy } from 'firebase/firestore';
import type { RenewalApplicationDisplay } from '@/types/renewal';
import { useRouter } from 'next/navigation';

export default function MyApplicationsPage() {
  const [applications, setApplications] = useState<RenewalApplicationDisplay[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { user, isLoading: isAuthLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isAuthLoading) return; // Wait until auth state is confirmed

    if (!user) {
      router.push('/login');
      return;
    }

    if (!isFirebaseConfigured) {
        setError("Firebase is not configured. Cannot fetch your applications.");
        setIsLoading(false);
        return;
    }

    const applicationsCollection = collection(db, 'renewalApplications');
    const q = query(
        applicationsCollection, 
        where('userId', '==', user.id),
        orderBy('submittedAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
        const fetchedApplications = querySnapshot.docs.map(doc => {
            const data = doc.data();
            const submissionDate = data.submittedAt 
                ? new Date(data.submittedAt.toDate()).toLocaleString()
                : 'N/A';

            return {
                id: doc.id,
                userId: data.userId,
                fullName: data.fullName,
                email: data.email,
                address: data.address,
                phoneNumber: data.phoneNumber,
                planSelection: data.planSelection,
                status: data.status,
                submissionDate: submissionDate,
            } as RenewalApplicationDisplay;
        });
        setApplications(fetchedApplications);
        setIsLoading(false);
    }, (err) => {
        console.error("Error fetching user's renewal applications:", err);
        setError("Failed to load your applications.");
        setIsLoading(false);
    });

    return () => unsubscribe();
  }, [user, isAuthLoading, router]);

  const getBadgeVariant = (status: 'Pending' | 'Approved' | 'Rejected') => {
    switch (status) {
      case 'Approved':
        return 'default';
      case 'Rejected':
        return 'destructive';
      case 'Pending':
      default:
        return 'secondary';
    }
  };

  if (isAuthLoading || isLoading) {
    return (
        <div className="flex h-screen w-full items-center justify-center bg-black text-white">
          <div className="flex flex-col items-center gap-2">
            <svg className="animate-spin h-8 w-8 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p className="text-muted-foreground">Loading your applications...</p>
          </div>
        </div>
      );
  }

  return (
    <div className="bg-black text-white min-h-[calc(100vh-var(--header-height)-var(--footer-height))] py-16" style={{'--header-height': '56px', '--footer-height': '180px'} as React.CSSProperties}>
        <div className="container mx-auto py-8">
            <Card className="bg-gray-900 border-gray-700">
                <CardHeader>
                <CardTitle>My Renewal Applications</CardTitle>
                <CardDescription>
                    Track the status of your submitted health insurance renewals.
                </CardDescription>
                </CardHeader>
                <CardContent>
                {error ? (
                    <div className="text-center p-8 text-destructive">
                        <p>{error}</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                        <TableRow>
                            <TableHead>Plan</TableHead>
                            <TableHead>Submission Date</TableHead>
                            <TableHead>Status</TableHead>
                        </TableRow>
                        </TableHeader>
                        <TableBody>
                        {applications.length > 0 ? (
                            applications.map((app) => (
                            <TableRow key={app.id}>
                                <TableCell className="font-medium">{app.planSelection}</TableCell>
                                <TableCell>{app.submissionDate}</TableCell>
                                <TableCell>
                                <Badge variant={getBadgeVariant(app.status)}>{app.status}</Badge>
                                </TableCell>
                            </TableRow>
                            ))
                        ) : (
                            <TableRow>
                            <TableCell colSpan={3} className="h-24 text-center">
                                You have not submitted any renewal applications.
                            </TableCell>
                            </TableRow>
                        )}
                        </TableBody>
                    </Table>
                    </div>
                )}
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
