
'use client';

import { Bar, BarChart, CartesianGrid, XAxis, Pie, PieChart, Line, LineChart, Tooltip as RechartsTooltip, ResponsiveContainer, Legend } from "recharts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { CheckCircle2, XCircle, Clock, FileDown, Filter } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Link from 'next/link';

// --- Mock Data ---

// 1. Summary Cards
const summaryStats = [
  { title: "Active Policies", value: "1,250", icon: CheckCircle2, color: "text-green-500" },
  { title: "Expired Policies", value: "82", icon: XCircle, color: "text-red-500" },
  { title: "Upcoming Renewals", value: "45", icon: Clock, color: "text-yellow-500" },
];

// 2. Enrollment by Plan Type (Pie Chart)
const enrollmentData = [
  { plan: 'Individual', members: 2400, fill: 'hsl(var(--chart-1))' },
  { plan: 'Family', members: 1850, fill: 'hsl(var(--chart-2))' },
  { plan: 'Corporate', members: 3200, fill: 'hsl(var(--chart-3))' },
  { plan: 'Educators', members: 980, fill: 'hsl(var(--chart-4))' },
  { plan: 'Firefighters', members: 450, fill: 'hsl(var(--chart-5))' },
];

// 3. Monthly Renewals by Plan (Line Chart)
const monthlyRenewalsData = [
  { month: 'Jan', Individual: 40, Family: 25, Corporate: 60 },
  { month: 'Feb', Individual: 35, Family: 22, Corporate: 55 },
  { month: 'Mar', Individual: 45, Family: 30, Corporate: 65 },
  { month: 'Apr', Individual: 50, Family: 35, Corporate: 70 },
  { month: 'May', Individual: 48, Family: 33, Corporate: 68 },
  { month: 'Jun', Individual: 55, Family: 40, Corporate: 75 },
];

// 4. Pending Renewals Table
const pendingRenewals = [
  { policyId: "POL-738921", memberName: "John Doe", plan: "Individual Plan", status: 'Pending' as const },
  { policyId: "POL-445566", memberName: "Sophie Moore", plan: "Educators Plan", status: 'Pending' as const },
  { policyId: "POL-123456", memberName: "Acme Corp", plan: "Corporate Plan", status: 'Verification' as const },
  { policyId: "POL-654321", memberName: "Robert Brown", plan: "Family Floater", status: 'Pending' as const },
];

const getBadgeVariant = (status: 'Pending' | 'Verification') => {
  switch (status) {
    case 'Verification': return 'default';
    case 'Pending': default: return 'secondary';
  }
};

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6 py-6">
      {/* Filters and Actions */}
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <h1 className="text-2xl font-bold">Analytics Dashboard</h1>
        <div className="flex items-center gap-2 ml-auto">
          <Select>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by Plan Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Plans</SelectItem>
              <SelectItem value="individual">Individual</SelectItem>
              <SelectItem value="family">Family</SelectItem>
              <SelectItem value="corporate">Corporate</SelectItem>
            </SelectContent>
          </Select>
           <Button variant="outline">
            <FileDown className="mr-2 h-4 w-4" />
            Export CSV
          </Button>
        </div>
      </div>
      
      {/* 1. Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        {summaryStats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        {/* 2. Monthly Renewals Line Chart */}
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Monthly Renewals</CardTitle>
            <CardDescription>Number of renewals processed each month.</CardDescription>
          </CardHeader>
          <CardContent>
             <ChartContainer config={{}} className="h-[250px] w-full">
                <LineChart data={monthlyRenewalsData} margin={{ top: 5, right: 20, left: -10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
                    <RechartsTooltip content={<ChartTooltipContent />} />
                    <Legend />
                    <Line type="monotone" dataKey="Individual" stroke="hsl(var(--chart-1))" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="Family" stroke="hsl(var(--chart-2))" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="Corporate" stroke="hsl(var(--chart-3))" strokeWidth={2} dot={false} />
                </LineChart>
             </ChartContainer>
          </CardContent>
        </Card>

        {/* 3. Enrollment by Plan Type Pie Chart */}
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Enrollment by Plan</CardTitle>
            <CardDescription>Total members enrolled in each plan type.</CardDescription>
          </CardHeader>
          <CardContent>
             <ChartContainer config={{ members: { label: 'Members' } }} className="mx-auto aspect-square max-h-[250px]">
                <PieChart>
                  <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
                  <Pie data={enrollmentData} dataKey="members" nameKey="plan" innerRadius={60} strokeWidth={5} />
                </PieChart>
              </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* 4. Pending Renewals Table */}
      <div className="grid gap-4 md:grid-cols-1">
        <Card>
          <CardHeader>
            <CardTitle>Pending Renewals & Verifications</CardTitle>
            <CardDescription>
              Policies that require administrative action.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Policy ID</TableHead>
                  <TableHead>Member Name</TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead className="text-right">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pendingRenewals.map((renewal) => (
                  <TableRow key={renewal.policyId}>
                    <TableCell className="font-medium">{renewal.policyId}</TableCell>
                    <TableCell>{renewal.memberName}</TableCell>
                    <TableCell>{renewal.plan}</TableCell>
                    <TableCell className="text-right">
                       <Badge variant={getBadgeVariant(renewal.status)}>{renewal.status}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
