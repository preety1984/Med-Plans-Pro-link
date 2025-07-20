
'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import FamilyPremiumCalculator from "@/components/FamilyPremiumCalculator";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

const inpatientBenefitsFamily = [
  { benefit: "Inpatient Cover", limit1: "500,000", limit2: "500,000" },
  { benefit: "Surgical & Medical Treatment", limit1: "500,000", limit2: "500,000" },
  { benefit: "Confinement (Normal & Caesarian)", limit1: "100,000", limit2: "125,000" },
  { benefit: "Maternity Cash Benefit (Public Hospital)", limit1: "25,000", limit2: "30,000" },
  { benefit: "Congenital treatment for newborn (Lifetime)", limit1: "75,000", limit2: "100,000" },
  { benefit: "Fertility Treatment", limit1: "100,000", limit2: "150,000" },
  { benefit: "Public hospital inpatient hospitalisation", limit1: "1,500 per day", limit2: "1,500 per day" },
  { benefit: "Ambulance Service", limit1: "20,000", limit2: "25,000" },
  { benefit: "Funeral Benefit", limit1: "20,000", limit2: "30,000" },
  { benefit: "Hearing Aids Benefits (every 5 years)", limit1: "50,000", limit2: "75,000" },
];

const outpatientBenefitsFamily = [
  { benefit: "Overall Annual Outpatient Limit", option1: "20,000", option2: "30,000" },
  { benefit: "Consultation, Medicines, and Investigation", option1: "20,000", option2: "30,000" },
  { benefit: "Physiotherapy/Chiropractor", option1: "3,000", option2: "5,000" },
  { benefit: "Chronic Disease", option1: "2,000", option2: "4,000" },
  { benefit: "Optical Benefits and Contact Lenses (every 2 yrs)", option1: "4,000", option2: "8,000" },
  { benefit: "Dental Benefits", option1: "10,000", option2: "15,000" },
  { benefit: "Vaccination, Food Supplement and Vitamins", option1: "2,000", option2: "3,000" },
];

const excessTreatmentFamily = [
  { type: "Inpatient Treatment", excess1: "Nil", excess2: "Nil" },
  { type: "Outpatient Treatment", excess1: "20%", excess2: "20%" },
];

const monthlyPremiumFamily = [
    { category: "Main Member", option1: "1,875", option2: "2,625" },
];

export default function FamilyBenefitsPage() {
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
          <p className="text-2xl font-semibold text-gray-300">FAMILY MEMBERSHIP</p>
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
                  <TableHead colSpan={2} className="text-center text-gray-300">Family Limit per Year (Rs)</TableHead>
                </TableRow>
                <TableRow>
                  <TableHead className="text-gray-300 w-1/2"></TableHead>
                  <TableHead className="text-right text-gray-300 w-1/4">Option 1</TableHead>
                  <TableHead className="text-right text-gray-300 w-1/4">Option 2</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {inpatientBenefitsFamily.map((item, index) => (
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
                {outpatientBenefitsFamily.map((item, index) => (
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
                {excessTreatmentFamily.map((item, index) => (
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
                {monthlyPremiumFamily.map((item, index) => (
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
              <li>Benefits are Shared among family members</li>
              <li>Premium excludes an annual policy fee of Rs 200.</li>
              <li>Terms and conditions are as per policy wordings</li>
            </ul>
          </CardContent>
        </Card>

        <div className="py-16">
            <FamilyPremiumCalculator />
        </div>

      </div>
    </div>
  );
}
