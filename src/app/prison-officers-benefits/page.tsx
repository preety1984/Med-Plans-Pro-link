
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import PrisonOfficersPremiumCalculator from "@/components/PrisonOfficersPremiumCalculator";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import type React from 'react';

const inpatientBenefitsPrisonOfficers = [
  { benefit: "Inpatient Cover (Per illness/Lifetime - Subject to Scale of Cost)", option1: "100,000", option2: "300,000", option3: "500,000" },
  { benefit: "Surgical & Medical Treatment (Per illness / accident)", option1: "100,000", option2: "300,000", option3: "500,000" },
  { benefit: "Confinement (Normal & Caesarian)", option1: "50,000", option2: "75,000", option3: "100,000" },
  { benefit: "Maternity Cash Benefit (Public Hospital)", option1: "10,000", option2: "15,000", option3: "20,000" },
  { benefit: "Congenital Treatment for Newborn (Lifetime)", option1: "50,000", option2: "75,000", option3: "100,000" },
  { benefit: "In Vitro Fertilisation (Female)", option1: "50,000", option2: "75,000", option3: "100,000" },
  { benefit: "Public Hospital Hospitalisation (max 10 days - deductible 1st 2 days)", option1: "1,500/day", option2: "1,500/day", option3: "1,500/day" },
  { benefit: "Ambulance Service (life-threatening cases, paramedic report required)", option1: "5,000", option2: "5,000", option3: "5,000" },
  { benefit: "Funeral Benefit (Accidental/Natural Death)", option1: "15,000", option2: "25,000", option3: "30,000" },
];

const outpatientBenefitsPrisonOfficers = [
  { benefit: "Overall Annual Outpatient Limit", option1: "15,000", option2: "25,000", option3: "35,000" },
  { benefit: "Consultation, Medicines, Pre-natal", option1: "10,000", option2: "15,000", option3: "20,000" },
  { benefit: "Physiotherapy/Chiropractor", option1: "3,000", option2: "4,000", option3: "5,000" },
  { benefit: "Chronic Disease", option1: "4,000", option2: "6,000", option3: "8,000" },
  { benefit: "Optical Benefits (every 2 years)", option1: "6,000", option2: "8,000", option3: "10,000" },
  { benefit: "Dental Benefits", option1: "6,000", option2: "8,000", option3: "10,000" },
  { benefit: "Hearing Aids Benefits", option1: "6,000", option2: "8,000", option3: "10,000" },
  { benefit: "Preventive Care (1 Visit/Test/year)", option1: "1,000", option2: "2,000", option3: "2,500" },
];

const excessTreatmentPrisonOfficers = [
  { type: "Inpatient Treatment", excess: "Nil" },
  { type: "Outpatient Treatment", excess: "20%" },
];

const monthlyPremiumPrisonOfficers = [
  { category: "Main Member (up to age 65)", option1: "1,395", option2: "1,860", option3: "2,169" },
  { category: "Adult Dependant (Spouse)", option1: "1,255", option2: "1,676", option3: "1,951" },
  { category: "Child Dependant (below 18)", option1: "1,186", option2: "1,585", option3: "1,845" },
  { category: "Members above 65 years old", option1: "1,744", option2: "2,324", option3: "2,712" },
];

const catastropheCoverPrisonOfficers = [
  { level: "Level 1", cover: "500,000", premium: "466" },
  { level: "Level 2", cover: "1,000,000", premium: "663" },
  { level: "Level 3", cover: "2,000,000", premium: "775" },
  { level: "Level 4", cover: "3,000,000", premium: "930" },
];
const catastropheExcess = "Rs 100,000";

const notesPrisonOfficers = [
    "Employees and Spouse above 60 years old are limited to a catastrophe cover of Rs 1M.",
    "All limits apply per insured person.",
    "An annual processing fee of Rs 200 is not included in premiums.",
];


export default function PrisonOfficersBenefitsPage() {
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
          <h1 className="text-4xl font-bold text-primary mb-2">PRISON OFFICERS HEALTH INSURANCE</h1>
          <p className="text-2xl font-semibold text-gray-300">TABLE OF BENEFITS 2025-2026</p>
        </header>

        <Card className="mb-8 bg-gray-900 border-gray-700">
          <CardHeader>
            <CardTitle className="text-2xl text-primary">INPATIENT COVER (Limit in Rs)</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-gray-300 w-2/5">Benefits</TableHead>
                  <TableHead className="text-right text-gray-300">Option 1</TableHead>
                  <TableHead className="text-right text-gray-300">Option 2</TableHead>
                  <TableHead className="text-right text-gray-300">Option 3</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {inpatientBenefitsPrisonOfficers.map((item, index) => (
                  <TableRow key={index} className="border-gray-700">
                    <TableCell className="text-gray-400">{item.benefit}</TableCell>
                    <TableCell className="text-right text-gray-400">{item.option1}</TableCell>
                    <TableCell className="text-right text-gray-400">{item.option2}</TableCell>
                    <TableCell className="text-right text-gray-400">{item.option3}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="mb-8 bg-gray-900 border-gray-700">
          <CardHeader>
            <CardTitle className="text-2xl text-primary">OUTPATIENT COVER (Limit in Rs)</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-gray-300 w-2/5">Benefits</TableHead>
                  <TableHead className="text-right text-gray-300">Option 1</TableHead>
                  <TableHead className="text-right text-gray-300">Option 2</TableHead>
                  <TableHead className="text-right text-gray-300">Option 3</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {outpatientBenefitsPrisonOfficers.map((item, index) => (
                  <TableRow key={index} className="border-gray-700">
                    <TableCell className="text-gray-400">{item.benefit}</TableCell>
                    <TableCell className="text-right text-gray-400">{item.option1}</TableCell>
                    <TableCell className="text-right text-gray-400">{item.option2}</TableCell>
                    <TableCell className="text-right text-gray-400">{item.option3}</TableCell>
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
                  <TableHead className="text-gray-300 w-1/2">Treatment Type</TableHead>
                  <TableHead className="text-right text-gray-300 w-1/2">All Options</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {excessTreatmentPrisonOfficers.map((item, index) => (
                  <TableRow key={index} className="border-gray-700">
                    <TableCell className="text-gray-400">{item.type}</TableCell>
                    <TableCell className="text-right text-gray-400">{item.excess}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        
        <Card className="mb-8 bg-gray-900 border-gray-700">
          <CardHeader>
            <CardTitle className="text-2xl text-primary">MONTHLY PREMIUM (in Rs)</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-gray-300 w-2/5">CATEGORY</TableHead>
                  <TableHead className="text-right text-gray-300">Option 1</TableHead>
                  <TableHead className="text-right text-gray-300">Option 2</TableHead>
                  <TableHead className="text-right text-gray-300">Option 3</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {monthlyPremiumPrisonOfficers.map((item, index) => (
                  <TableRow key={index} className="border-gray-700">
                    <TableCell className="text-gray-400">{item.category}</TableCell>
                    <TableCell className="text-right text-gray-400">{item.option1}</TableCell>
                    <TableCell className="text-right text-gray-400">{item.option2}</TableCell>
                    <TableCell className="text-right text-gray-400">{item.option3}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="mb-8 bg-gray-900 border-gray-700">
          <CardHeader>
            <CardTitle className="text-2xl text-primary">CATASTROPHE COVER PLANS</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-gray-300">Level</TableHead>
                  <TableHead className="text-right text-gray-300">Cover (Rs)</TableHead>
                  <TableHead className="text-right text-gray-300">Monthly Premium (Rs)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {catastropheCoverPrisonOfficers.map((item, index) => (
                  <TableRow key={index} className="border-gray-700">
                    <TableCell className="text-gray-400">{item.level}</TableCell>
                    <TableCell className="text-right text-gray-400">{item.cover}</TableCell>
                    <TableCell className="text-right text-gray-400">{item.premium}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <p className="text-right mt-4 text-lg font-semibold text-gray-300">Excess per illness: <span className="text-accent">{catastropheExcess}</span></p>
          </CardContent>
        </Card>


        <Card className="mb-8 bg-gray-900 border-gray-700">
          <CardHeader>
            <CardTitle className="text-2xl text-primary">Notes</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc list-inside space-y-2 text-gray-400">
              {notesPrisonOfficers.map((note, index) => (
                <li key={index}>{note}</li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <div className="py-16">
            <PrisonOfficersPremiumCalculator />
        </div>

      </div>
    </div>
  );
}
