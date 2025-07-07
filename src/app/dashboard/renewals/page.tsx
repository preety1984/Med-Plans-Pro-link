
'use client';

import { useEffect, useState, useTransition } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { db, isFirebaseConfigured } from '@/lib/firebase';
import { collection, getDocs, query, orderBy, onSnapshot } from 'firebase/firestore';
import type { RenewalApplicationDisplay } from '@/types/renewal';
import { approveApplication, rejectApplication } from '@/actions/renewalActions';

export default function RenewalsPage() {
  const [applications, setApplications] = useState<RenewalApplicationDisplay[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  useEffect(() => {
    if (!isFirebaseConfigured) {
        setError("Firebase is not configured. Cannot fetch renewals.");
        setIsLoading(false);
        return;
    }

    const applicationsCollection = collection(db, 'renewalApplications');
    const q = query(applicationsCollection, orderBy('submittedAt', 'desc'));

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
        console.error("Error fetching renewal applications:", err);
        setError("Failed to load renewal applications.");
        setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleApprove = (id: string) => {
    startTransition(async () => {
        const result = await approveApplication(id);
        if (result.success) {
            toast({ title: 'Success', description: result.success });
        } else {
            toast({ title: 'Error', description: result.error, variant: 'destructive' });
        }
    });
  };

  const handleReject = (id: string) => {
    startTransition(async () => {
        const result = await rejectApplication(id);
        if (result.success) {
            toast({ title: 'Success', description: result.success });
        } else {
            toast({ title: 'Error', description: result.error, variant: 'destructive' });
        }
    });
  };

  const getBadgeVariant = (status: 'Pending' | 'Approved' | 'Rejected') => {
    switch (status) {
      case 'Approved':
        return 'default'; // primary color (green)
      case 'Rejected':
        return 'destructive';
      case 'Pending':
      default:
        return 'secondary';
    }
  };

  return (
    <div className="container mx-auto py-8">
      <Card>
        <CardHeader>
          <CardTitle>Renewal Applications</CardTitle>
          <CardDescription>
            Review and manage all submitted health insurance renewal applications.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center p-8">
              <p>Loading applications...</p>
            </div>
          ) : error ? (
            <div className="text-center p-8 text-destructive">
                <p>{error}</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Full Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Plan</TableHead>
                    <TableHead>Submitted</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {applications.length > 0 ? (
                    applications.map((app) => (
                      <TableRow key={app.id}>
                        <TableCell className="font-medium">{app.fullName}</TableCell>
                        <TableCell>{app.email}</TableCell>
                        <TableCell>{app.planSelection}</TableCell>
                        <TableCell>{app.submissionDate}</TableCell>
                        <TableCell>
                          <Badge variant={getBadgeVariant(app.status)}>{app.status}</Badge>
                        </TableCell>
                        <TableCell className="text-right space-x-2">
                           {app.status === 'Pending' && (
                             <>
                               <Button size="sm" onClick={() => handleApprove(app.id)} disabled={isPending} className="bg-green-600 hover:bg-green-700">Approve</Button>
                               <Button variant="destructive" size="sm" onClick={() => handleReject(app.id)} disabled={isPending}>Reject</Button>
                             </>
                           )}
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={6} className="h-24 text-center">
                        No renewal applications found.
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
  );
}
