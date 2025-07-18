
'use client';

import { Bar, BarChart, CartesianGrid, XAxis, Pie, PieChart, Sector, Tooltip as RechartsTooltip, ResponsiveContainer } from "recharts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { ArrowUpRight, DollarSign, Users, FileText } from "lucide-react";
import Link from 'next/link';

// Mock Data - In a real app, this would come from an API or context
const summaryStats = [
  { title: "Total Revenue", value: "Rs 452,318.87", change: "+20.1% from last month", icon: DollarSign },
  { title: "Active Members", value: "+2350", change: "+180.1% from last month", icon: Users },
  { title: "New Claims", value: "+573", change: "+19% from last month", icon: FileText },
];

const claimsData = [
  { status: 'Approved', count: 45, fill: 'hsl(var(--chart-1))' },
  { status: 'Pending', count: 22, fill: 'hsl(var(--chart-3))' },
  { status: 'Rejected', count: 12, fill: 'hsl(var(--chart-2))' },
];

const renewalsData = [
  { month: "Jan", renewals: 186 },
  { month: "Feb", renewals: 305 },
  { month: "Mar", renewals: 237 },
  { month: "Apr", renewals: 273 },
  { month: "May", renewals: 209 },
  { month: "Jun", renewals: 214 },
];

const recentRenewals = [
  { policyId: "POL-738921", memberName: "John Doe", plan: "Individual Plan", status: 'Pending' as const },
  { policyId: "POL-938103", memberName: "Jane Smith", plan: "Family Floater", status: 'Approved' as const },
  { policyId: "POL-112233", memberName: "Chris Lee", plan: "Corporate Plan", status: 'Approved' as const },
  { policyId: "POL-445566", memberName: "Sophie Moore", plan: "Educators Plan", status: 'Pending' as const },
];

const getBadgeVariant = (status: 'Pending' | 'Approved' | 'Rejected') => {
  switch (status) {
    case 'Approved': return 'default';
    case 'Rejected': return 'destructive';
    case 'Pending': default: return 'secondary';
  }
};

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6 py-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {summaryStats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Renewals Overview</CardTitle>
            <CardDescription>Monthly policy renewals for the last 6 months.</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <ChartContainer config={{ renewals: { label: "Renewals", color: "hsl(var(--chart-1))" } }}>
              <BarChart accessibilityLayer data={renewalsData}>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                  tickFormatter={(value) => value.slice(0, 3)}
                />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="dot" />}
                />
                <Bar dataKey="renewals" fill="var(--color-renewals)" radius={8} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Claims by Status</CardTitle>
            <CardDescription>Breakdown of all processed and pending claims.</CardDescription>
          </CardHeader>
          <CardContent>
             <ChartContainer config={{ count: { label: 'Claims' } }} className="mx-auto aspect-square max-h-[250px]">
                <PieChart>
                  <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
                  <Pie data={claimsData} dataKey="count" nameKey="status" innerRadius={60} strokeWidth={5} />
                </PieChart>
              </ChartContainer>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:grid-cols-1">
        <Card>
          <CardHeader className="flex flex-row items-center">
            <div className="grid gap-2">
              <CardTitle>Recent Renewals</CardTitle>
              <CardDescription>
                Recently submitted renewal applications.
              </CardDescription>
            </div>
            <Button asChild size="sm" className="ml-auto gap-1">
              <Link href="/dashboard/renewals">
                View All
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Policy ID</TableHead>
                  <TableHead>Member</TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead className="text-right">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentRenewals.map((renewal) => (
                  <TableRow key={renewal.policyId}>
                    <TableCell>
                      <div className="font-medium">{renewal.policyId}</div>
                    </TableCell>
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
