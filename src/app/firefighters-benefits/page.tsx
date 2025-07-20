
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import FirefighterIndividualPremiumCalculator from "@/components/FirefighterIndividualPremiumCalculator";
import FirefighterFamilyPremiumCalculator from "@/components/FirefighterFamilyPremiumCalculator";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import type React from 'react';

// Data for Individual Membership
const inpatientBenefitsIndividual = [
  { benefit: "Inpatient Cover", limit: "100,000" },
  { benefit: "Surgical & Medical Treatment", limit: "100,000" },
  { benefit: "Confinement (Normal & Caesarian)", limit: "100,000" },
  { benefit: "Maternity Cash Benefit (Public Hospital)", limit: "50,000" },
  { benefit: "Congenital Treatment for Newborn (Lifetime)", limit: "10,000" },
  { benefit: "Fertility Treatment", limit: "50,000" },
  { benefit: "Public Hospital Inpatient Hospitalisation", limit: "1,500 per day" },
  { benefit: "Ambulance Service", limit: "10,000" },
  { benefit: "Funeral Benefit", limit: "15,000" },
  { benefit: "Hearing Aids Benefits (every 5 years)", limit: "50,000" },
];
const inpatientIndividualPremium = "Rs 513";

const outpatientBenefitsIndividual = [
  { benefit: "Overall Annual Outpatient Limit", option1: "15,000", option2: "25,000" },
  { benefit: "Consultation, Medicines, and Investigation", option1: "15,000", option2: "25,000" },
  { benefit: "Physiotherapy / Chiropractor", option1: "3,000", option2: "5,000" },
  { benefit: "Chronic Disease", option1: "4,000", option2: "7,000" },
  { benefit: "Optical Benefits (every 2 yrs)", option1: "2,000", option2: "3,000" },
  { benefit: "Dental Benefits", option1: "5,000", option2: "8,000" },
  { benefit: "Vaccination, Food Supplement & Vitamins", option1: "2,000", option2: "3,000" },
];
const outpatientIndividualPremiumOpt1 = "Rs 638";
const outpatientIndividualPremiumOpt2 = "Rs 819";

const excessIndividual = [ { type: "Inpatient Treatment", excess: "Nil" }, { type: "Outpatient Treatment", excess: "20%" },];

const catastropheCoverIndividual = [
  { level: "Level 1", coverage: "Rs 500,000", premium: "400" },
  { level: "Level 2", coverage: "Rs 1,000,000", premium: "575" },
  { level: "Level 3", coverage: "Rs 2,000,000", premium: "675" },
];
const catastropheIndividualExcess = "Rs 25,000";

const notesIndividual = [
  "Inpatient cover is compulsory.",
  "Outpatient cover is optional.",
  "Level 1 of Catastrophe cover is compulsory.",
  "Premium excludes annual policy fee of Rs 200.",
];

// Data for Family Membership
const inpatientBenefitsFamily = [
  { benefit: "Inpatient Cover", option1: "450,000", option2: "600,000" },
  { benefit: "Surgical & Medical Treatment", option1: "450,000", option2: "600,000" },
  { benefit: "Maternity Confinement (Normal & Caesarian)", option1: "90,000", option2: "120,000" },
  { benefit: "Annual Mental Health Support", option1: "50,000", option2: "75,000" },
  { benefit: "Extended Sick Leave Support (Cash Benefit)", option1: "15,000", option2: "25,000" },
  { benefit: "Congenital Treatment for Newborn (Lifetime)", option1: "70,000", option2: "90,000" },
  { benefit: "Public Hospital Inpatient Hospitalisation", option1: "1,400 per day", option2: "1,600 per day" },
  { benefit: "Ambulance Service", option1: "18,000", option2: "22,000" },
  { benefit: "Funeral Benefit", option1: "18,000", option2: "28,000" },
  { benefit: "Vision/Hearing Screening (every 2 years)", option1: "10,000", option2: "15,000" },
];

const outpatientBenefitsFamily = [
  { benefit: "Overall Annual Outpatient Limit", option1: "25,000", option2: "35,000" },
  { benefit: "Consultation, Medicines, and Investigation", option1: "25,000", option2: "35,000" },
  { benefit: "Physiotherapy / Chiropractor", option1: "3,500", option2: "5,500" },
  { benefit: "Chronic Disease Management", option1: "2,500", option2: "4,500" },
  { benefit: "Optical Benefits and Contact Lenses (2 yrs)", option1: "5,000", option2: "9,000" },
  { benefit: "Dental Benefits", option1: "12,000", option2: "18,000" },
  { benefit: "School Env. Vaccinations & Wellness Programs", option1: "3,000", option2: "5,000" },
];

const excessFamily = [
  { type: "Inpatient Treatment", option1: "Nil", option2: "Nil" },
  { type: "Outpatient Treatment", option1: "15%", option2: "10%" },
];

const monthlyPremiumFamily = [
    { category: "Family Only", option1: "1,750", option2: "2,500" },
    { category: "Family + 1 Dependent", option1: "2,500", option2: "3,500" },
    { category: "Family + 2 Dependents", option1: "2,800", option2: "4,000" },
    { category: "Family + 3 Dependents", option1: "3,500", option2: "5,000" },
    { category: "Family + 4 Dependents", option1: "3,800", option2: "5,400" },
    { category: "Family + 5 Dependents", option1: "3,900", option2: "5,550" },
];

const notesFamily = [
  "Premiums exclude annual policy fee of Rs 200.",
  "Benefits coverage is based on the chosen plan option.",
  "All dependents must meet eligibility requirements.",
  "Terms and conditions apply as per policy wording.",
];

export default function FirefightersBenefitsPage() {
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

  const SectionTitle: React.FC<{ icon?: string; title: string; className?: string }> = ({ icon, title, className }) => (
    <CardTitle className={`text-2xl text-primary mb-3 flex items-center ${className}`}>
      {icon && <span role="img" aria-hidden="true" className="mr-3 text-3xl">{icon}</span>}
      {title}
    </CardTitle>
  );
  
  return (
    <div className="bg-black text-white min-h-[calc(100vh-var(--header-height)-var(--footer-height))] py-12" style={{'--header-height': '56px', '--footer-height': '180px'} as React.CSSProperties}>
      <div className="container mx-auto px-4">
        <header className="text-center mb-10">
          <h1 className="text-4xl font-bold text-primary mb-2">TABLE OF BENEFITS 2025-2026</h1>
          <p className="text-2xl font-semibold text-gray-300">Firefighters Health Insurance</p>
        </header>

        <Tabs defaultValue="individual" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-gray-800 mb-8">
            <TabsTrigger value="individual" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground py-3 text-lg">Individual Membership</TabsTrigger>
            <TabsTrigger value="family" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground py-3 text-lg">Family Membership</TabsTrigger>
          </TabsList>

          {/* Individual Membership Content */}
          <TabsContent value="individual">
            <div className="space-y-8">
              <Card className="bg-gray-900 border-gray-700">
                <CardHeader><SectionTitle icon="🏥" title="INPATIENT COVER" /></CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader><TableRow><TableHead className="text-gray-300">Benefits</TableHead><TableHead className="text-right text-gray-300">Limit per Year (Rs)</TableHead></TableRow></TableHeader>
                    <TableBody>
                      {inpatientBenefitsIndividual.map((item, index) => (
                        <TableRow key={index} className="border-gray-700"><TableCell className="text-gray-400">{item.benefit}</TableCell><TableCell className="text-right text-gray-400">{item.limit}</TableCell></TableRow>
                      ))}
                    </TableBody>
                  </Table>
                  <p className="text-right mt-4 text-md font-semibold text-gray-300">Inpatient Monthly Premium per Person: <span className="text-accent">{inpatientIndividualPremium}</span></p>
                </CardContent>
              </Card>

              <Card className="bg-gray-900 border-gray-700">
                <CardHeader><SectionTitle icon="🩺" title="OUTPATIENT COVER (Optional)" /></CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader><TableRow><TableHead className="text-gray-300">Benefits</TableHead><TableHead className="text-right text-gray-300">Option 1 (Rs)</TableHead><TableHead className="text-right text-gray-300">Option 2 (Rs)</TableHead></TableRow></TableHeader>
                    <TableBody>
                      {outpatientBenefitsIndividual.map((item, index) => (
                        <TableRow key={index} className="border-gray-700"><TableCell className="text-gray-400">{item.benefit}</TableCell><TableCell className="text-right text-gray-400">{item.option1}</TableCell><TableCell className="text-right text-gray-400">{item.option2}</TableCell></TableRow>
                      ))}
                    </TableBody>
                  </Table>
                  <p className="text-right mt-4 text-md font-semibold text-gray-300">Outpatient Monthly Premium per Person: Option 1: <span className="text-accent">{outpatientIndividualPremiumOpt1}</span> | Option 2: <span className="text-accent">{outpatientIndividualPremiumOpt2}</span></p>
                </CardContent>
              </Card>

              <Card className="bg-gray-900 border-gray-700">
                <CardHeader><SectionTitle icon="📉" title="EXCESS" /></CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader><TableRow><TableHead className="text-gray-300">Treatment Type</TableHead><TableHead className="text-right text-gray-300">Excess</TableHead></TableRow></TableHeader>
                    <TableBody>
                      {excessIndividual.map((item, index) => (
                        <TableRow key={index} className="border-gray-700"><TableCell className="text-gray-400">{item.type}</TableCell><TableCell className="text-right text-gray-400">{item.excess}</TableCell></TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <Card className="bg-gray-900 border-gray-700">
                <CardHeader><SectionTitle icon="🚨" title="CATASTROPHE COVER PLANS (Level 1 compulsory)" /></CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader><TableRow><TableHead className="text-gray-300">Level</TableHead><TableHead className="text-gray-300">Coverage Amount</TableHead><TableHead className="text-right text-gray-300">Monthly Premium (Rs)</TableHead></TableRow></TableHeader>
                    <TableBody>
                      {catastropheCoverIndividual.map((item, index) => (
                        <TableRow key={index} className="border-gray-700"><TableCell className="text-gray-400">{item.level}</TableCell><TableCell className="text-gray-400">{item.coverage}</TableCell><TableCell className="text-right text-gray-400">{item.premium}</TableCell></TableRow>
                      ))}
                    </TableBody>
                  </Table>
                  <p className="text-right mt-4 text-md font-semibold text-gray-300">Excess per illness: <span className="text-accent">{catastropheIndividualExcess}</span></p>
                </CardContent>
              </Card>

              <Card className="bg-gray-900 border-gray-700">
                <CardHeader><SectionTitle icon="📝" title="NOTES" /></CardHeader>
                <CardContent><ul className="list-disc list-inside space-y-1 text-gray-400">{notesIndividual.map((note, idx) => <li key={idx}>{note}</li>)}</ul></CardContent>
              </Card>
              
              <FirefighterIndividualPremiumCalculator />
            </div>
          </TabsContent>

          {/* Family Membership Content */}
          <TabsContent value="family">
            <div className="space-y-8">
              <Card className="bg-gray-900 border-gray-700">
                <CardHeader><SectionTitle icon="🏥" title="INPATIENT COVER" /></CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader><TableRow><TableHead className="text-gray-300 w-1/2">Benefits</TableHead><TableHead className="text-right text-gray-300 w-1/4">Option 1 (Rs)</TableHead><TableHead className="text-right text-gray-300 w-1/4">Option 2 (Rs)</TableHead></TableRow></TableHeader>
                    <TableBody>
                      {inpatientBenefitsFamily.map((item, index) => (
                        <TableRow key={index} className="border-gray-700"><TableCell className="text-gray-400">{item.benefit}</TableCell><TableCell className="text-right text-gray-400">{item.option1}</TableCell><TableCell className="text-right text-gray-400">{item.option2}</TableCell></TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <Card className="bg-gray-900 border-gray-700">
                <CardHeader><SectionTitle icon="🩺" title="OUTPATIENT COVER" /></CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader><TableRow><TableHead className="text-gray-300">Benefits</TableHead><TableHead className="text-right text-gray-300">Option 1 (Rs)</TableHead><TableHead className="text-right text-gray-300">Option 2 (Rs)</TableHead></TableRow></TableHeader>
                    <TableBody>
                      {outpatientBenefitsFamily.map((item, index) => (
                        <TableRow key={index} className="border-gray-700"><TableCell className="text-gray-400">{item.benefit}</TableCell><TableCell className="text-right text-gray-400">{item.option1}</TableCell><TableCell className="text-right text-gray-400">{item.option2}</TableCell></TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <Card className="bg-gray-900 border-gray-700">
                <CardHeader><SectionTitle icon="📉" title="EXCESS" /></CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader><TableRow><TableHead className="text-gray-300 w-1/2">Treatment Type</TableHead><TableHead className="text-right text-gray-300 w-1/4">Option 1</TableHead><TableHead className="text-right text-gray-300 w-1/4">Option 2</TableHead></TableRow></TableHeader>
                    <TableBody>
                      {excessFamily.map((item, index) => (
                        <TableRow key={index} className="border-gray-700"><TableCell className="text-gray-400">{item.type}</TableCell><TableCell className="text-right text-gray-400">{item.option1}</TableCell><TableCell className="text-right text-gray-400">{item.option2}</TableCell></TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <Card className="bg-gray-900 border-gray-700">
                <CardHeader><SectionTitle icon="💳" title="MONTHLY PREMIUM (Inpatient & Outpatient)" /></CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader><TableRow><TableHead className="text-gray-300">CATEGORY</TableHead><TableHead className="text-right text-gray-300">Option 1 (Rs)</TableHead><TableHead className="text-right text-gray-300">Option 2 (Rs)</TableHead></TableRow></TableHeader>
                    <TableBody>
                      {monthlyPremiumFamily.map((item, index) => (
                        <TableRow key={index} className="border-gray-700"><TableCell className="text-gray-400">{item.category}</TableCell><TableCell className="text-right text-gray-400">{item.option1}</TableCell><TableCell className="text-right text-gray-400">{item.option2}</TableCell></TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <Card className="bg-gray-900 border-gray-700">
                <CardHeader><SectionTitle icon="📝" title="NOTES" /></CardHeader>
                <CardContent><ul className="list-disc list-inside space-y-1 text-gray-400">{notesFamily.map((note, idx) => <li key={idx}>{note}</li>)}</ul></CardContent>
              </Card>

              <FirefighterFamilyPremiumCalculator />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
