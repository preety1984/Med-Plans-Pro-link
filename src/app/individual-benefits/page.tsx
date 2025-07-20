
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import PremiumCalculator from "@/components/PremiumCalculator"; 
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

const inpatientBenefits = [
  { benefit: "Inpatient Cover", limit: "100,000" },
  { benefit: "Surgical & Medical Treatment", limit: "100,000" },
  { benefit: "Confinement (Normal & Caesarian)", limit: "100,000" },
  { benefit: "Maternity Cash Benefit (Public Hospital)", limit: "50,000" },
  { benefit: "Congenital treatment for newborn (Lifetime)", limit: "10,000" },
  { benefit: "Fertility Treatment", limit: "50,000" },
  { benefit: "Public hospital inpatient hospitalisation", limit: "1,500 per day" },
  { benefit: "Ambulance Service", limit: "10,000" },
  { benefit: "Funeral Benefit", limit: "15,000" },
  { benefit: "Hearing Aids Benefits (every 5 years)", limit: "50,000" },
];

const outpatientBenefits = [
  { benefit: "Overall Annual Outpatient Limit", option1: "15,000", option2: "25,000" },
  { benefit: "Consultation, Medicines, and Investigation", option1: "15,000", option2: "25,000" },
  { benefit: "Physiotherapy/Chiropractor", option1: "3,000", option2: "5,000" },
  { benefit: "Chronic Disease", option1: "4,000", option2: "7,000" },
  { benefit: "Optical Benefits and Contact Lenses (every 2 yrs)", option1: "2,000", option2: "3,000" },
  { benefit: "Dental Benefits", option1: "5,000", option2: "8,000" },
  { benefit: "Vaccination, Food Supplement and Vitamins", option1: "2,000", option2: "3,000" },
];

const excessTreatment = [
  { type: "Inpatient Treatment", excess: "Nil" },
  { type: "Outpatient Treatment", excess: "20%" },
];

const catastropheCover = [
  { level: "Level 1 - Rs 500,000", premium: "400" },
  { level: "Level 2 - Rs 1,000,000", premium: "575" },
  { level: "Level 3 - Rs 2,000,000", premium: "675" },
];

export default function IndividualBenefitsPage() {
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
          <p className="text-2xl font-semibold text-gray-300">INDIVIDUAL MEMBERSHIP</p>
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
                  <TableHead className="text-right text-gray-300">Limit per Year (Rs)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {inpatientBenefits.map((item, index) => (
                  <TableRow key={index} className="border-gray-700">
                    <TableCell className="text-gray-400">{item.benefit}</TableCell>
                    <TableCell className="text-right text-gray-400">{item.limit}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <p className="text-right mt-4 text-lg font-semibold text-gray-300">Inpatient Monthly Premium per Person: <span className="text-accent">Rs 513</span></p>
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
                {outpatientBenefits.map((item, index) => (
                  <TableRow key={index} className="border-gray-700">
                    <TableCell className="text-gray-400">{item.benefit}</TableCell>
                    <TableCell className="text-right text-gray-400">{item.option1}</TableCell>
                    <TableCell className="text-right text-gray-400">{item.option2}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <div className="text-right mt-4 text-lg font-semibold text-gray-300">
                Outpatient Monthly Premium per Person: Option 1: <span className="text-accent">Rs 638</span>, Option 2: <span className="text-accent">Rs 819</span>
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
            <Card className="bg-gray-900 border-gray-700">
            <CardHeader>
                <CardTitle className="text-2xl text-primary">EXCESS</CardTitle>
            </CardHeader>
            <CardContent>
                <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead className="text-gray-300">Treatment Type</TableHead>
                    <TableHead className="text-right text-gray-300">Excess</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {excessTreatment.map((item, index) => (
                    <TableRow key={index} className="border-gray-700">
                        <TableCell className="text-gray-400">{item.type}</TableCell>
                        <TableCell className="text-right text-gray-400">{item.excess}</TableCell>
                    </TableRow>
                    ))}
                </TableBody>
                </Table>
            </CardContent>
            </Card>

            <Card className="bg-gray-900 border-gray-700">
            <CardHeader>
                <CardTitle className="text-2xl text-primary">CATASTROPHE COVER PLANS</CardTitle>
                <CardDescription className="text-gray-500">Benefits - Per Illness / Lifetime</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead className="text-gray-300">Level</TableHead>
                    <TableHead className="text-right text-gray-300">Monthly Premium (Rs)</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {catastropheCover.map((item, index) => (
                    <TableRow key={index} className="border-gray-700">
                        <TableCell className="text-gray-400">{item.level}</TableCell>
                        <TableCell className="text-right text-gray-400">{item.premium}</TableCell>
                    </TableRow>
                    ))}
                </TableBody>
                </Table>
                <p className="text-right mt-4 text-lg font-semibold text-gray-300">Excess per illness: <span className="text-accent">Rs 25,000</span></p>
            </CardContent>
            </Card>
        </div>
        
        <Card className="mb-8 bg-gray-900 border-gray-700">
          <CardHeader>
            <CardTitle className="text-2xl text-primary">Notes</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-decimal list-inside space-y-2 text-gray-400">
              <li>Inpatient cover is compulsory.</li>
              <li>Outpatient cover is optional. Member may choose either Option 1 or Option 2.</li>
              <li>Level 1 of the Catastrophe cover is compulsory.</li>
              <li>Premium excludes an annual policy fee of Rs 200.</li>
            </ul>
          </CardContent>
        </Card>

        <div className="py-16">
            <PremiumCalculator />
        </div>

      </div>
    </div>
  );
}
