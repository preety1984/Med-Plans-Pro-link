
'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import EducatorsPremiumCalculator from "@/components/EducatorsPremiumCalculator";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import type React from 'react';

const inpatientBenefitsEducators = [
  { benefit: "Inpatient Cover", limit1: "450,000", limit2: "600,000" },
  { benefit: "Surgical & Medical Treatment", limit1: "450,000", limit2: "600,000" },
  { benefit: "Maternity Confinement (Normal & Caesarian)", limit1: "90,000", limit2: "120,000" },
  { benefit: "Annual Mental Health Support", limit1: "50,000", limit2: "75,000" },
  { benefit: "Extended Sick Leave Support (Cash Benefit)", limit1: "15,000", limit2: "25,000" },
  { benefit: "Congenital treatment for newborn (Lifetime)", limit1: "70,000", limit2: "90,000" },
  { benefit: "Public hospital inpatient hospitalisation", limit1: "1,400 per day", limit2: "1,600 per day" },
  { benefit: "Ambulance Service", limit1: "18,000", limit2: "22,000" },
  { benefit: "Funeral Benefit", limit1: "18,000", limit2: "28,000" },
  { benefit: "Vision/Hearing Screening (every 2 years)", limit1: "10,000", limit2: "15,000" },
];

const outpatientBenefitsEducators = [
  { benefit: "Overall Annual Outpatient Limit", option1: "25,000", option2: "35,000" },
  { benefit: "Consultation, Medicines, Investigation", option1: "25,000", option2: "35,000" },
  { benefit: "Physiotherapy/Chiropractor", option1: "3,500", option2: "5,500" },
  { benefit: "Chronic Disease Management", option1: "2,500", option2: "4,500" },
  { benefit: "Optical Benefits and Contact Lenses (every 2 yrs)", option1: "5,000", option2: "9,000" },
  { benefit: "Dental Benefits", option1: "12,000", option2: "18,000" },
  { benefit: "School Environment Vaccinations & Wellness Programs", option1: "3,000", option2: "5,000" },
];

const excessTreatmentEducators = [
  { type: "Inpatient Treatment", excess1: "Nil", excess2: "Nil" },
  { type: "Outpatient Treatment", excess1: "15%", excess2: "10%" },
];

const monthlyPremiumEducators = [
    { category: "Educator Only", option1: "1,750", option2: "2,500" },
    { category: "Educator + 1 Dependent", option1: "2,500", option2: "3,500" },
    { category: "Educator + 2 Dependents", option1: "2,800", option2: "4,000" },
    { category: "Educator + 3 Dependents", option1: "3,500", option2: "5,000" },
    { category: "Educator + 4 Dependents", option1: "3,800", option2: "5,400" },
    { category: "Educator + 5 Dependents", option1: "3,900", option2: "5,550" },
];

export default function EducatorsBenefitsPage() {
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
          <h1 className="text-4xl font-bold text-primary mb-2">TABLE OF BENEFITS 2025-2026</h1>
          <p className="text-2xl font-semibold text-gray-300">EDUCATORS MEMBERSHIP</p>
        </header>

        <Card className="mb-8 bg-gray-900 border-gray-700">
          <CardHeader>
            <CardTitle className="text-2xl text-primary">INPATIENT COVER</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-gray-300">Benefits</TableHead>
                  <TableHead colSpan={2} className="text-center text-gray-300">Scheme Limit per Year (Rs)</TableHead>
                </TableRow>
                <TableRow>
                  <TableHead className="text-gray-300 w-1/2"></TableHead>
                  <TableHead className="text-right text-gray-300 w-1/4">Option 1</TableHead>
                  <TableHead className="text-right text-gray-300 w-1/4">Option 2</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {inpatientBenefitsEducators.map((item, index) => (
                  <TableRow key={index} className="border-gray-700">
                    <TableCell className="text-gray-400">{item.benefit}</TableCell>
                    <TableCell className="text-right text-gray-400">{item.limit1}</TableCell>
                    <TableCell className="text-right text-gray-400">{item.limit2}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="mb-8 bg-gray-900 border-gray-700">
          <CardHeader>
            <CardTitle className="text-2xl text-primary">OUTPATIENT COVER</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-gray-300">Benefits</TableHead>
                  <TableHead className="text-right text-gray-300">Option 1 (Rs)</TableHead>
                  <TableHead className="text-right text-gray-300">Option 2 (Rs)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {outpatientBenefitsEducators.map((item, index) => (
                  <TableRow key={index} className="border-gray-700">
                    <TableCell className="text-gray-400">{item.benefit}</TableCell>
                    <TableCell className="text-right text-gray-400">{item.option1}</TableCell>
                    <TableCell className="text-right text-gray-400">{item.option2}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="mb-8 bg-gray-900 border-gray-700">
          <CardHeader>
            <CardTitle className="text-2xl text-primary">EXCESS</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                 <TableRow>
                  <TableHead className="text-gray-300">Treatment Type</TableHead>
                  <TableHead colSpan={2} className="text-center text-gray-300">Excess</TableHead>
                </TableRow>
                 <TableRow>
                  <TableHead className="text-gray-300 w-1/2"></TableHead>
                  <TableHead className="text-right text-gray-300 w-1/4">Option 1</TableHead>
                  <TableHead className="text-right text-gray-300 w-1/4">Option 2</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {excessTreatmentEducators.map((item, index) => (
                  <TableRow key={index} className="border-gray-700">
                    <TableCell className="text-gray-400">{item.type}</TableCell>
                    <TableCell className="text-right text-gray-400">{item.excess1}</TableCell>
                    <TableCell className="text-right text-gray-400">{item.excess2}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        
        <Card className="mb-8 bg-gray-900 border-gray-700">
          <CardHeader>
            <CardTitle className="text-2xl text-primary">MONTHLY PREMIUM (INPATIENT & OUTPATIENT)</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-gray-300">CATEGORY</TableHead>
                  <TableHead className="text-right text-gray-300">Option 1 (Rs)</TableHead>
                  <TableHead className="text-right text-gray-300">Option 2 (Rs)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {monthlyPremiumEducators.map((item, index) => (
                  <TableRow key={index} className="border-gray-700">
                    <TableCell className="text-gray-400">{item.category}</TableCell>
                    <TableCell className="text-right text-gray-400">{item.option1}</TableCell>
                    <TableCell className="text-right text-gray-400">{item.option2}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="bg-gray-900 border-gray-700">
          <CardHeader>
            <CardTitle className="text-2xl text-primary">Notes</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-decimal list-inside space-y-2 text-gray-400">
              <li>Benefits coverage is subject to the selected option and scheme rules.</li>
              <li>Premium excludes an annual policy fee of Rs 200.</li>
              <li>Terms and conditions are as per policy wordings.</li>
              <li>Dependent coverage is subject to verification and policy terms.</li>
            </ul>
          </CardContent>
        </Card>

        <div className="py-16">
            <EducatorsPremiumCalculator />
        </div>

      </div>
    </div>
  );
}
