
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import CorporatePremiumCalculator from "@/components/CorporatePremiumCalculator";
import { Building } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

const corporateBenefits = [
  { category: "Inpatient Hospitalization", details: "Rs 200,000 per employee per year" },
  { category: "Surgical & Medical Treatment", details: "Covered under Inpatient hospitalization" },
  { category: "Maternity Benefit (Normal & Caesarean)", details: "Rs 75,000 per delivery (up to 2 deliveries)" },
  { category: "Newborn Baby Cover", details: "Rs 25,000 (from day 1 of birth)" },
  { category: "Daycare Procedures", details: "Rs 50,000 per year" },
  { category: "Outpatient Consultation & Medicines", details: "Rs 20,000 per year" },
  { category: "Chronic Disease Management", details: "Rs 15,000 per year" },
  { category: "Dental & Optical Care", details: "Rs 8,000 per year" },
  { category: "Annual Wellness Screening", details: "Rs 5,000 per employee" },
  { category: "Vaccinations & Preventive Care", details: "Rs 3,000 per year" },
  { category: "Ambulance Services", details: "Rs 10,000 per year" },
  { category: "Funeral Assistance", details: "Rs 20,000 (one-time)" },
  { category: "Hearing Aids (every 5 years)", details: "Rs 15,000" },
  { category: "Catastrophic Illness Cover", details: "Rs 1,000,000 (lifetime coverage)" },
  { category: "Hospital Cash Benefit (Public Hospital)", details: "Rs 1,500 per day" },
  { category: "Psychiatric / Mental Health Support", details: "Rs 10,000 per year" },
  { category: "Telemedicine & Virtual Consultations", details: "Unlimited (registered providers only)" },
  { category: "Dependent Coverage", details: "Spouse + 2 children (optional with additional premium)" },
  { category: "Premium Co-Payment (Employer/Employee)", details: "Customizable (e.g., 80/20 employer-employee split)" },
  { category: "Excess / Co-payment", details: "10% on outpatient; Nil on inpatient" },
];

const premiumComponents = [
  { type: "Inpatient Cover", premium: 513 },
  { type: "Outpatient Cover Option 1", premium: 638 },
  { type: "Outpatient Cover Option 2", premium: 819 },
  { type: "Catastrophic Cover - Level 1", premium: 400 },
  { type: "Catastrophic Cover - Level 2", premium: 575 },
  { type: "Catastrophic Cover - Level 3", premium: 675 },
];

export default function CorporateBenefitsPage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    if (!isLoading && !user) {
      toast({
        title: "Authentication Required",
        description: "Please log in to view the plan benefits.",
        variant: "destructive",
      });
      router.push('/login');
    }
  }, [user, isLoading, router, toast]);

  if (isLoading || !user) {
    return (
      <div className="bg-black text-white min-h-[calc(100vh-var(--header-height)-var(--footer-height))] py-12 flex items-center justify-center" style={{'--header-height': '56px', '--footer-height': '180px'} as React.CSSProperties}>
        <div className="flex flex-col items-center gap-2">
          <svg className="animate-spin h-8 w-8 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="text-muted-foreground">Verifying access...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-black text-white min-h-[calc(100vh-var(--header-height)-var(--footer-height))] py-12" style={{'--header-height': '56px', '--footer-height': '180px'} as React.CSSProperties}>
      <div className="container mx-auto px-4">
        <header className="text-center mb-10">
          <h1 className="text-4xl font-bold text-primary mb-2 flex items-center justify-center gap-3">
            <Building className="h-10 w-10" />
            Corporate Health Insurance
          </h1>
          <p className="text-2xl font-semibold text-gray-300">TABLE OF BENEFITS 2025-2026</p>
        </header>

        <Card className="mb-8 bg-gray-900 border-gray-700">
          <CardHeader>
            <CardTitle className="text-2xl text-primary">Corporate Health Plan Benefits</CardTitle>
            <CardDescription className="text-gray-400">Comprehensive benefits designed for your workforce.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-gray-300 w-1/3">Benefit Category</TableHead>
                    <TableHead className="text-gray-300">Coverage Details / Limits</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {corporateBenefits.map((item, index) => (
                    <TableRow key={index} className="border-gray-700">
                      <TableCell className="font-medium text-gray-300">{item.category}</TableCell>
                      <TableCell className="text-gray-400">{item.details}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
        
        <div className="py-16">
            <Card className="mb-8 bg-gray-800 border-gray-600">
                <CardHeader>
                    <CardTitle className="text-xl text-primary">Base Monthly Premiums</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="text-gray-300">Coverage Type</TableHead>
                                <TableHead className="text-right text-gray-300">Base Monthly Premium (Rs)</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {premiumComponents.map(item => (
                                <TableRow key={item.type} className="border-gray-700">
                                    <TableCell className="text-gray-400">{item.type}</TableCell>
                                    <TableCell className="text-right font-mono text-gray-400">{item.premium.toLocaleString()}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                    <p className="text-sm text-gray-500 mt-4">
                        Note: Optional costs for dependents and the annual policy fee (Rs 200) are not included in this estimate.
                    </p>
                </CardContent>
            </Card>
            <CorporatePremiumCalculator />
        </div>

      </div>
    </div>
  );
}
