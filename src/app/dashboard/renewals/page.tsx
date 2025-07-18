
'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import type { RenewalApplicationDisplay } from '@/types/renewal';

// Mock data since backend is removed
const mockApplications: RenewalApplicationDisplay[] = [
    {
        id: "app123",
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

export default function RenewalsPage() {
  const [applications, setApplications] = useState<RenewalApplicationDisplay[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    // Simulate fetching data
    setTimeout(() => {
        setApplications(mockApplications);
        setIsLoading(false);
    }, 500);
  }, []);

  const handleApprove = (id: string) => {
    setApplications(apps => apps.map(app => app.id === id ? { ...app, status: 'Approved' } : app));
    toast({ title: 'Success', description: `Application ${id} has been approved.` });
  };

  const handleReject = (id: string) => {
    setApplications(apps => apps.map(app => app.id === id ? { ...app, status: 'Rejected' } : app));
    toast({ title: 'Success', description: `Application ${id} has been rejected.` });
  };

  const getBadgeVariant = (status: 'Pending' | 'Approved' | 'Rejected') => {
    switch (status) {
      case 'Approved':
        return 'default'; // In dark mode, this will be the primary color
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
                               <Button size="sm" variant="secondary" onClick={() => handleApprove(app.id)} className="bg-green-600/20 text-green-400 hover:bg-green-600/30">Approve</Button>
                               <Button variant="destructive" size="sm" onClick={() => handleReject(app.id)}>Reject</Button>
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
