
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, FileDown, PlusCircle, MoreVertical, Filter } from "lucide-react";

// Mock data for invoices
const invoices = [
  { id: 'INV-2024-001', memberName: 'John Doe', policyId: 'POL123', amount: 'Rs 1,500', issueDate: '2024-05-01', dueDate: '2024-06-01', status: 'Paid' as const },
  { id: 'INV-2024-002', memberName: 'Jane Smith', policyId: 'POL456', amount: 'Rs 2,500', issueDate: '2024-05-05', dueDate: '2024-06-05', status: 'Pending' as const },
  { id: 'INV-2024-003', memberName: 'Chris Lee', policyId: 'POL789', amount: 'Rs 1,800', issueDate: '2024-04-15', dueDate: '2024-05-15', status: 'Overdue' as const },
  { id: 'INV-2024-004', memberName: 'Sophie Moore', policyId: 'POL101', amount: 'Rs 3,200', issueDate: '2024-05-10', dueDate: '2024-06-10', status: 'Paid' as const },
];

const getStatusBadgeVariant = (status: 'Paid' | 'Pending' | 'Overdue') => {
  switch (status) {
    case 'Paid':
      return 'default';
    case 'Overdue':
      return 'destructive';
    case 'Pending':
    default:
      return 'secondary';
  }
};

export default function BillingPage() {
  return (
    <div className="container mx-auto py-8">
      <Card>
        <CardHeader>
          <CardTitle>Billing & Invoices</CardTitle>
          <CardDescription>
            Manage invoices, track payments, and handle billing cycles.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
            <div className="relative w-full sm:max-w-xs">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search invoices..."
                className="pl-8 w-full"
              />
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <Button variant="outline" size="sm">
                <Filter className="mr-2 h-4 w-4" />
                Filter by Status
              </Button>
              <Button variant="outline" size="sm">
                <FileDown className="mr-2 h-4 w-4" />
                Export
              </Button>
              <Button size="sm">
                <PlusCircle className="mr-2 h-4 w-4" />
                New Invoice
              </Button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice ID</TableHead>
                  <TableHead>Member Name</TableHead>
                  <TableHead>Policy ID</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Issue Date</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoices.length > 0 ? (
                  invoices.map((invoice) => (
                    <TableRow key={invoice.id}>
                      <TableCell className="font-medium">{invoice.id}</TableCell>
                      <TableCell>{invoice.memberName}</TableCell>
                      <TableCell>{invoice.policyId}</TableCell>
                      <TableCell>{invoice.amount}</TableCell>
                      <TableCell>{invoice.issueDate}</TableCell>
                      <TableCell>{invoice.dueDate}</TableCell>
                      <TableCell>
                        <Badge variant={getStatusBadgeVariant(invoice.status)}>{invoice.status}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="h-4 w-4" />
                          <span className="sr-only">Invoice Actions</span>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={8} className="h-24 text-center text-muted-foreground">
                      No invoices found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
