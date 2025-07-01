
'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from '@/components/ui/badge';
import { db, isFirebaseConfigured } from '@/lib/firebase';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import type { RenewalApplication } from '@/types/renewal';

export default function RenewalsPage() {
  const [applications, setApplications] = useState<RenewalApplication[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isFirebaseConfigured) {
        setError("Firebase is not configured. Cannot fetch renewals.");
        setIsLoading(false);
        return;
    }

    const fetchApplications = async () => {
      try {
        const applicationsCollection = collection(db, 'renewalApplications');
        const q = query(applicationsCollection, orderBy('submissionTimestamp', 'desc'));
        const querySnapshot = await getDocs(q);
        
        const fetchedApplications = querySnapshot.docs.map(doc => {
            const data = doc.data();
            // Fallback for submissionDate for older documents if submissionTimestamp doesn't exist
            const submissionDate = data.submissionTimestamp 
                ? new Date(data.submissionTimestamp.toDate()).toLocaleDateString()
                : new Date(data.submissionDate).toLocaleDateString();

            return {
                id: doc.id,
                userId: data.userId,
                fullName: data.fullName,
                email: data.email,
                planSelection: data.planSelection,
                submissionDate: submissionDate,
            } as RenewalApplication;
        });
        setApplications(fetchedApplications);
      } catch (err) {
        console.error("Error fetching renewal applications:", err);
        setError("Failed to load renewal applications.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchApplications();
  }, []);

  return (
    <div className="container mx-auto py-8">
      <Card>
        <CardHeader>
          <CardTitle>Renewal Applications</CardTitle>
          <CardDescription>
            Review all submitted health insurance renewal applications.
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
                    <TableHead>Email Address</TableHead>
                    <TableHead>Plan Selected</TableHead>
                    <TableHead>Submission Date</TableHead>
                    <TableHead>Status</TableHead>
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
                          <Badge variant="secondary">Pending</Badge>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={5} className="h-24 text-center">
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
