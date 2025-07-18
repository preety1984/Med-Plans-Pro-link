
'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/context/AuthContext';

export default function RenewalsPage() {
  const { renewalApplications, updateRenewalStatus, isLoading: isAuthLoading } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    // We use a local loading state to handle the initial render effect
    // and avoid flashes of "Loading..." if data is already available in the context.
    if (!isAuthLoading) {
      setIsLoading(false);
    }
  }, [isAuthLoading]);

  const handleApprove = (id: string) => {
    updateRenewalStatus(id, 'Approved');
    toast({ title: 'Success', description: `Application ${id} has been approved.` });
  };

  const handleReject = (id: string) => {
    updateRenewalStatus(id, 'Rejected');
    toast({ title: 'Success', description: `Application ${id} has been rejected.` });
  };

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
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Policy ID</TableHead>
                    <TableHead>Full Name</TableHead>
                    <TableHead>Plan</TableHead>
                    <TableHead>Submitted</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {renewalApplications.length > 0 ? (
                    renewalApplications.map((app) => (
                      <TableRow key={app.id}>
                        <TableCell className="font-medium">{app.policyId}</TableCell>
                        <TableCell>{app.fullName}</TableCell>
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
