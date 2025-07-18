
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, FileDown, PlusCircle, MoreVertical, Filter } from "lucide-react";

export default function ClaimsPage() {
  // Mock data for claims
  const claims = [
    { id: 'CLM001', memberName: 'John Doe', policyId: 'POL123', amount: 'Rs 15,000', status: 'Approved' as const, submittedDate: '2023-03-10' },
    { id: 'CLM002', memberName: 'Jane Smith', policyId: 'POL456', amount: 'Rs 5,000', status: 'Pending' as const, submittedDate: '2023-03-12' },
    { id: 'CLM003', memberName: 'Chris Lee', policyId: 'POL789', amount: 'Rs 25,000', status: 'Rejected' as const, submittedDate: '2023-03-05' },
    { id: 'CLM004', memberName: 'Sophie Moore', policyId: 'POL101', amount: 'Rs 12,500', status: 'Approved' as const, submittedDate: '2023-02-28' },
  ];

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
          <CardTitle>Claims Management</CardTitle>
          <CardDescription>
            Review, process, and manage all member insurance claims.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
            <div className="relative w-full sm:max-w-xs">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search claims..."
                className="pl-8 w-full"
              />
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <Button variant="outline" size="sm">
                <Filter className="mr-2 h-4 w-4" />
                Filter
              </Button>
              <Button variant="outline" size="sm">
                <FileDown className="mr-2 h-4 w-4" />
                Export
              </Button>
              <Button size="sm">
                <PlusCircle className="mr-2 h-4 w-4" />
                New Claim
              </Button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Claim ID</TableHead>
                  <TableHead>Member Name</TableHead>
                  <TableHead>Policy ID</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date Submitted</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {claims.length > 0 ? (
                  claims.map((claim) => (
                    <TableRow key={claim.id}>
                      <TableCell className="font-medium">{claim.id}</TableCell>
                      <TableCell>{claim.memberName}</TableCell>
                      <TableCell>{claim.policyId}</TableCell>
                      <TableCell>{claim.amount}</TableCell>
                      <TableCell>
                        <Badge variant={getBadgeVariant(claim.status)}>{claim.status}</Badge>
                      </TableCell>
                      <TableCell>{claim.submittedDate}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="h-4 w-4" />
                          <span className="sr-only">Claim Actions</span>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={7} className="h-24 text-center text-muted-foreground">
                      No claims found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
          {/* Placeholder for pagination controls */}
        </CardContent>
      </Card>
    </div>
  );
}
