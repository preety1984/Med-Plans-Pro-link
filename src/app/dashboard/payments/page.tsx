
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, FileDown, MoreVertical, Filter, ArrowUpDown } from "lucide-react";

// Mock data for payments
const payments = [
  { id: 'PAY-001', memberName: 'John Doe', invoiceId: 'INV-2024-001', amount: 'Rs 1,500', paymentDate: '2024-05-15', method: 'Credit Card', status: 'Completed' as const },
  { id: 'PAY-002', memberName: 'Sophie Moore', invoiceId: 'INV-2024-004', amount: 'Rs 3,200', paymentDate: '2024-05-20', method: 'Bank Transfer', status: 'Completed' as const },
  { id: 'PAY-003', memberName: 'Jane Smith', invoiceId: 'INV-2024-002', amount: 'Rs 2,500', paymentDate: 'N/A', method: 'N/A', status: 'Pending' as const },
  { id: 'PAY-004', memberName: 'Chris Lee', invoiceId: 'INV-2024-003', amount: 'Rs 1,800', paymentDate: '2024-05-18', method: 'Credit Card', status: 'Failed' as const },
];

const getStatusBadgeVariant = (status: 'Completed' | 'Pending' | 'Failed') => {
  switch (status) {
    case 'Completed':
      return 'default';
    case 'Failed':
      return 'destructive';
    case 'Pending':
    default:
      return 'secondary';
  }
};

export default function PaymentsPage() {
  return (
    <div className="container mx-auto py-8">
      <Card>
        <CardHeader>
          <CardTitle>Payments</CardTitle>
          <CardDescription>
            Track and manage premium payments from all members.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
            <div className="relative w-full sm:max-w-xs">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search payments..."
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
            </div>
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Transaction ID</TableHead>
                  <TableHead>Member Name</TableHead>
                  <TableHead>Invoice ID</TableHead>
                  <TableHead>
                    <Button variant="ghost" className="p-0 hover:bg-transparent">
                      Amount <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                  </TableHead>
                  <TableHead>Payment Date</TableHead>
                  <TableHead>Method</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {payments.length > 0 ? (
                  payments.map((payment) => (
                    <TableRow key={payment.id}>
                      <TableCell className="font-medium">{payment.id}</TableCell>
                      <TableCell>{payment.memberName}</TableCell>
                      <TableCell>{payment.invoiceId}</TableCell>
                      <TableCell>{payment.amount}</TableCell>
                      <TableCell>{payment.paymentDate}</TableCell>
                      <TableCell>{payment.method}</TableCell>
                      <TableCell>
                        <Badge variant={getStatusBadgeVariant(payment.status)}>{payment.status}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="h-4 w-4" />
                          <span className="sr-only">Payment Actions</span>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={8} className="h-24 text-center text-muted-foreground">
                      No payments found.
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
