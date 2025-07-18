
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileDown, Calendar, BarChart2 } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

// Mock data for demonstration
const mockClaimsReportData = [
  { id: 'CLM001', memberName: 'John Doe', amount: 'Rs 15,000', status: 'Approved' as const },
  { id: 'CLM002', memberName: 'Jane Smith', amount: 'Rs 5,000', status: 'Pending' as const },
  { id: 'CLM003', memberName: 'Chris Lee', amount: 'Rs 25,000', status: 'Rejected' as const },
];
const mockRenewalsReportData = [
  { policyId: "POL-738921", fullName: "John Doe", plan: "Individual Medical", status: 'Pending' as const },
  { policyId: "POL-938103", fullName: "Jane Smith", plan: "Family Floater", status: 'Approved' as const },
];
const mockFinancialReportData = [
  { month: 'Jan 2024', revenue: 'Rs 350,000', expenses: 'Rs 120,000', net: 'Rs 230,000' },
  { month: 'Feb 2024', revenue: 'Rs 410,000', expenses: 'Rs 150,000', net: 'Rs 260,000' },
];

const getBadgeVariant = (status: 'Pending' | 'Approved' | 'Rejected') => {
    switch (status) {
      case 'Approved': return 'default';
      case 'Rejected': return 'destructive';
      case 'Pending': default: return 'secondary';
    }
};

export default function ReportsPage() {
  return (
    <div className="container mx-auto py-8">
      <Card>
        <CardHeader>
          <CardTitle>Reports</CardTitle>
          <CardDescription>Generate and view various financial and operational reports.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="flex flex-col sm:flex-row items-center gap-4 mb-8 p-4 border rounded-lg bg-card-foreground/5">
                <div className="flex-1 w-full sm:w-auto">
                    <label htmlFor="report-type" className="text-sm font-medium mb-1 block">Report Type</label>
                    <Select>
                        <SelectTrigger id="report-type">
                            <SelectValue placeholder="Select a report type" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="claims">Claims Summary</SelectItem>
                            <SelectItem value="renewals">Renewals List</SelectItem>
                            <SelectItem value="financials">Financial Statement</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="flex-1 w-full sm:w-auto">
                    <label htmlFor="date-range" className="text-sm font-medium mb-1 block">Date Range</label>
                     <Select>
                        <SelectTrigger id="date-range">
                            <SelectValue placeholder="Select a date range" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="monthly">Last 30 Days</SelectItem>
                            <SelectItem value="quarterly">Last Quarter</SelectItem>
                            <SelectItem value="yearly">Last Year</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="self-end">
                    <Button>
                        <BarChart2 className="mr-2 h-4 w-4" />
                        Generate Report
                    </Button>
                </div>
            </div>

            {/* Mock Report Display Area */}
            <div className="space-y-8">
                {/* Claims Report Example */}
                <section>
                    <h3 className="text-lg font-semibold mb-2">Claims Summary: Last 30 Days</h3>
                    <Table>
                        <TableHeader><TableRow><TableHead>Claim ID</TableHead><TableHead>Member</TableHead><TableHead>Amount</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
                        <TableBody>
                            {mockClaimsReportData.map(claim => (
                                <TableRow key={claim.id}>
                                    <TableCell>{claim.id}</TableCell><TableCell>{claim.memberName}</TableCell><TableCell>{claim.amount}</TableCell><TableCell><Badge variant={getBadgeVariant(claim.status)}>{claim.status}</Badge></TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </section>

                 {/* Renewals Report Example */}
                 <section>
                    <h3 className="text-lg font-semibold mb-2">Renewals List: Last 30 Days</h3>
                    <Table>
                        <TableHeader><TableRow><TableHead>Policy ID</TableHead><TableHead>Member</TableHead><TableHead>Plan</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
                        <TableBody>
                            {mockRenewalsReportData.map(renewal => (
                                <TableRow key={renewal.policyId}>
                                    <TableCell>{renewal.policyId}</TableCell><TableCell>{renewal.fullName}</TableCell><TableCell>{renewal.plan}</TableCell><TableCell><Badge variant={getBadgeVariant(renewal.status)}>{renewal.status}</Badge></TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </section>

                {/* Financial Report Example */}
                <section>
                    <h3 className="text-lg font-semibold mb-2">Financial Statement: Last Quarter</h3>
                     <Table>
                        <TableHeader><TableRow><TableHead>Month</TableHead><TableHead>Total Revenue</TableHead><TableHead>Total Expenses</TableHead><TableHead>Net Position</TableHead></TableRow></TableHeader>
                        <TableBody>
                            {mockFinancialReportData.map(item => (
                                <TableRow key={item.month}>
                                    <TableCell>{item.month}</TableCell><TableCell>{item.revenue}</TableCell><TableCell>{item.expenses}</TableCell><TableCell>{item.net}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </section>
            </div>

        </CardContent>
      </Card>
    </div>
  );
}
