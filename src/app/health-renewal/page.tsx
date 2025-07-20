
'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import React, { useState, useEffect } from 'react';
import { useRouter } from "next/navigation";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { plans } from '@/lib/plansData';
import { ArrowLeft, Plus, X, Calculator } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";


// Corrected imports from specific schema files
import { prisonOfficerPlanOptionValues, prisonOfficerCatastropheCoverValues } from "@/schemas/prisonOfficersPremiumCalculatorSchema";
import { educatorCategoryValues } from "@/schemas/educatorsPremiumCalculatorSchema";
import { firefighterFamilyCategoryValues } from "@/schemas/firefighterFamilyPremiumCalculatorSchema";


// --- Define a comprehensive schema for this complex page ---
const healthRenewalPageSchema = z.object({
  fullName: z.string().min(1, "Full name is required."),
  address: z.string().min(1, "Address is required."),
  email: z.string().email(),
  phoneNumber: z.string().min(1, "Phone number is required."),
  idNumber: z.string().min(1, "ID number is required."),
  inceptionDate: z.string().min(1, "Inception date is required."),
  expiredDate: z.string().min(1, "Expired date is required."),
  planSelection: z.string().optional(),
  premiumSummaryType: z.enum(["individual", "family", "prison_officer", "educators", "firefighters", "corporate"]).optional(),
  
  // Individual Plan Options
  individualPlanOption: z.enum(["option1", "option2"]).optional(),
  catastropheLevel2Selected: z.boolean().optional(),
  catastropheLevel3Selected: z.boolean().optional(),
  
  // Family Plan Options
  familyDependentCategory: z.string().optional(),
  familyPlanPackage: z.enum(["none", "option1", "option2"]).optional(),

  // Prison Officer Plan Options
  prisonOfficerMainMemberCount: z.coerce.number().optional(),
  prisonOfficerAdultDependantCount: z.coerce.number().optional(),
  prisonOfficerChildDependantCount: z.coerce.number().optional(),
  prisonOfficerSeniorMemberCount: z.coerce.number().optional(),
  prisonOfficerPlanOption: z.enum(prisonOfficerPlanOptionValues).optional(),
  prisonOfficerCatastropheCover: z.enum(prisonOfficerCatastropheCoverValues).optional(),

  // Educators Plan Options
  educatorCategory: z.enum(educatorCategoryValues).optional(),
  educatorPlanPackage: z.enum(["none", "option1", "option2"]).optional(),

  // Firefighters Plan Options
  firefighterMembershipType: z.enum(["individual", "family"]).optional(),
  firefighterIndividualPersons: z.coerce.number().optional(),
  firefighterIndividualOutpatient: z.enum(["none", "option1", "option2"]).optional(),
  firefighterIndividualCatastrophe2: z.boolean().optional(),
  firefighterIndividualCatastrophe3: z.boolean().optional(),
  firefighterFamilyCategory: z.enum(firefighterFamilyCategoryValues).optional(),
  firefighterFamilyPackage: z.enum(["option1", "option2"]).optional(),
});

type HealthRenewalPageValues = z.infer<typeof healthRenewalPageSchema>;

// --- Premium Data ---
// Individual Premiums
const PREMIUMS_INDIVIDUAL = {
  inpatient: 513,
  outpatientOption1: 638,
  outpatientOption2: 819,
  catastropheLevel1: 400,
  catastropheLevel2: 575,
  catastropheLevel3: 675,
};
const individualOption1Total = PREMIUMS_INDIVIDUAL.inpatient + PREMIUMS_INDIVIDUAL.outpatientOption1 + PREMIUMS_INDIVIDUAL.catastropheLevel1;
const individualOption2Total = PREMIUMS_INDIVIDUAL.inpatient + PREMIUMS_INDIVIDUAL.outpatientOption2 + PREMIUMS_INDIVIDUAL.catastropheLevel1;

// Family Premiums
const monthlyPremiumFamily = [
  { category: "Main Member", option1: "Rs 1,875", option2: "Rs 2,625" },
];
const familyCategoryLabels = monthlyPremiumFamily.map(item => item.category) as [string, ...string[]];

// Educator Premiums
const monthlyPremiumEducatorsData = [
  { category: "Educator Only", option1: 1750, option2: 2500 },
  { category: "Educator + 1 Dependent", option1: 2500, option2: 3500 },
  { category: "Educator + 2 Dependents", option1: 2800, option2: 4000 },
  { category: "Educator + 3 Dependents", option1: 3500, option2: 5000 },
  { category: "Educator + 4 Dependents", option1: 3800, option2: 5400 },
  { category: "Educator + 5 Dependents", option1: 3900, option2: 5550 },
];
const educatorCategoryLabels = monthlyPremiumEducatorsData.map(item => item.category) as [string, ...string[]];

// Prison Officer Premiums
const PREMIUMS_PRISON_OFFICER = {
  categories: {
    "Main Member (up to age 65)": { "Option 1": 1395, "Option 2": 1860, "Option 3": 2169 },
    "Adult Dependant (Spouse)": { "Option 1": 1255, "Option 2": 1676, "Option 3": 1951 },
    "Child Dependant (below 18)": { "Option 1": 1186, "Option 2": 1585, "Option 3": 1845 },
    "Members above 65 years old": { "Option 1": 1744, "Option 2": 2324, "Option 3": 2712 },
  },
  catastrophe: {
    "None": 0,
    "Level 1": 466,
    "Level 2": 663,
    "Level 3": 775,
    "Level 4": 930,
  }
};
const prisonOfficerMemberCategoryFields = [
    { name: "prisonOfficerMainMemberCount", label: "Main Members (up to 65)" },
    { name: "prisonOfficerAdultDependantCount", label: "Adult Dependants (Spouse)" },
    { name: "prisonOfficerChildDependantCount", label: "Child Dependants (below 18)" },
    { name: "prisonOfficerSeniorMemberCount", label: "Senior Members (above 65)" },
] as const;

// Firefighter Premiums
const PREMIUMS_FIREFIGHTER_INDIVIDUAL = {
  inpatient: 513,
  outpatientOption1: 638,
  outpatientOption2: 819,
  catastropheLevel1: 400,
  catastropheLevel2: 575,
  catastropheLevel3: 675,
};

const PREMIUMS_FIREFIGHTER_FAMILY: Record<typeof firefighterFamilyCategoryValues[number], { option1: number; option2: number }> = {
  "Family Only": { option1: 1750, option2: 2500 },
  "Family + 1 Dependent": { option1: 2500, option2: 3500 },
  "Family + 2 Dependents": { option1: 2800, option2: 4000 },
  "Family + 3 Dependents": { option1: 3500, option2: 5000 },
  "Family + 4 Dependents": { option1: 3800, option2: 5400 },
  "Family + 5 Dependents": { option1: 3900, option2: 5550 },
};

// Corporate Premiums
const PREMIUMS_CORPORATE = {
  inpatient: 513,
  outpatient: {
    "Option 1": 638,
    "Option 2": 819,
  },
  catastrophe: {
    "Level 1": 400,
    "Level 2": 575,
    "Level 3": 675,
  }
};

type CorporateOutpatientOption = keyof typeof PREMIUMS_CORPORATE.outpatient;
type CorporateCatastropheOption = keyof typeof PREMIUMS_CORPORATE.catastrophe;

type CorporatePlanConfiguration = {
  id: string;
  outpatientOption: CorporateOutpatientOption;
  catastropheOption: CorporateCatastropheOption;
  monthlyPremium: number;
  numberOfEmployees: number;
};


// --- Plan IDs for easier checking ---
const INDIVIDUAL_PLAN_ID = "individual-medical-health-insurance";
const FAMILY_PLAN_ID = "family-floater-health-insurance";
const PRISON_OFFICER_PLAN_ID = "prison-officers-health-insurance";
const EDUCATORS_PLAN_ID = "educators-health-insurance";
const FIREFIGHTERS_PLAN_ID = "firefighters-health-insurance";
const CORPORATE_PLAN_ID = "corporate-health-insurance";

export default function HealthRenewalPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [calculatedIndividualTotal, setCalculatedIndividualTotal] = useState(0);
  const [calculatedFamilyTotal, setCalculatedFamilyTotal] = useState(0);
  const [calculatedPrisonOfficerTotal, setCalculatedPrisonOfficerTotal] = useState(0);
  const [calculatedEducatorTotal, setCalculatedEducatorTotal] = useState(0);
  const [calculatedFirefighterIndividualTotal, setCalculatedFirefighterIndividualTotal] = useState(0);
  const [calculatedFirefighterFamilyTotal, setCalculatedFirefighterFamilyTotal] = useState(0);
  
  // State for Corporate Calculator
  const [corporatePlans, setCorporatePlans] = useState<CorporatePlanConfiguration[]>([]);
  const [totalCorporateMonthly, setTotalCorporateMonthly] = useState(0);
  const [showCorporateSummary, setShowCorporateSummary] = useState(false);


  const form = useForm<HealthRenewalPageValues>({
    resolver: zodResolver(healthRenewalPageSchema),
    defaultValues: {
      fullName: "",
      address: "",
      email: "",
      phoneNumber: "",
      idNumber: "",
      inceptionDate: "",
      expiredDate: "",
      planSelection: undefined,
      premiumSummaryType: undefined,
      individualPlanOption: undefined,
      catastropheLevel2Selected: false,
      catastropheLevel3Selected: false,
      familyDependentCategory: undefined,
      familyPlanPackage: "none",
      prisonOfficerMainMemberCount: 0,
      prisonOfficerAdultDependantCount: 0,
      prisonOfficerChildDependantCount: 0,
      prisonOfficerSeniorMemberCount: 0,
      prisonOfficerPlanOption: undefined,
      prisonOfficerCatastropheCover: "None",
      educatorCategory: undefined,
      educatorPlanPackage: "none",
      firefighterMembershipType: undefined,
      firefighterIndividualPersons: 1,
      firefighterIndividualOutpatient: "none",
      firefighterIndividualCatastrophe2: false,
      firefighterIndividualCatastrophe3: false,
      firefighterFamilyCategory: undefined,
      firefighterFamilyPackage: undefined,
    },
  });

  const planSelection = form.watch("planSelection");
  const selectedPremiumSummaryType = form.watch("premiumSummaryType");

  // Watchers for all plans
  const individualPlanOption = form.watch("individualPlanOption");
  const catastropheLevel2Selected = form.watch("catastropheLevel2Selected");
  const catastropheLevel3Selected = form.watch("catastropheLevel3Selected");
  const familyDependentCategory = form.watch("familyDependentCategory");
  const familyPlanPackage = form.watch("familyPlanPackage");
  const prisonOfficerPlanOption = form.watch("prisonOfficerPlanOption");
  const prisonOfficerCatastropheCover = form.watch("prisonOfficerCatastropheCover");
  const prisonOfficerMainMemberCount = form.watch("prisonOfficerMainMemberCount");
  const prisonOfficerAdultDependantCount = form.watch("prisonOfficerAdultDependantCount");
  const prisonOfficerChildDependantCount = form.watch("prisonOfficerChildDependantCount");
  const prisonOfficerSeniorMemberCount = form.watch("prisonOfficerSeniorMemberCount");
  const educatorCategory = form.watch("educatorCategory");
  const educatorPlanPackage = form.watch("educatorPlanPackage");
  const firefighterMembershipType = form.watch("firefighterMembershipType");
  const firefighterIndividualPersons = form.watch("firefighterIndividualPersons");
  const firefighterIndividualOutpatient = form.watch("firefighterIndividualOutpatient");
  const firefighterIndividualCatastrophe2 = form.watch("firefighterIndividualCatastrophe2");
  const firefighterIndividualCatastrophe3 = form.watch("firefighterIndividualCatastrophe3");
  const firefighterFamilyCategory = form.watch("firefighterFamilyCategory");
  const firefighterFamilyPackage = form.watch("firefighterFamilyPackage");

    // Corporate Calculator Handlers
    const calculateCorporateMonthlyPremium = (outpatient: CorporateOutpatientOption, catastrophe: CorporateCatastropheOption) => {
        return PREMIUMS_CORPORATE.inpatient + PREMIUMS_CORPORATE.outpatient[outpatient] + PREMIUMS_CORPORATE.catastrophe[catastrophe];
    };
    
    const addCorporatePlan = () => {
        const defaultOutpatient: CorporateOutpatientOption = 'Option 1';
        const defaultCatastrophe: CorporateCatastropheOption = 'Level 1';
        const newPlan: CorporatePlanConfiguration = {
            id: `plan-${Date.now()}`,
            outpatientOption: defaultOutpatient,
            catastropheOption: defaultCatastrophe,
            monthlyPremium: calculateCorporateMonthlyPremium(defaultOutpatient, defaultCatastrophe),
            numberOfEmployees: 1,
        };
        setCorporatePlans(prev => [...prev, newPlan]);
        setShowCorporateSummary(false);
    };

    const removeCorporatePlan = (id: string) => {
        setCorporatePlans(prev => prev.filter(plan => plan.id !== id));
        setShowCorporateSummary(false);
    };

    const handleCorporateOptionChange = (id: string, type: 'outpatient' | 'catastrophe' | 'employees', value: string | number) => {
        setCorporatePlans(prev => prev.map(plan => {
            if (plan.id === id) {
                const updatedPlan = { ...plan };
                if (type === 'outpatient') {
                    updatedPlan.outpatientOption = value as CorporateOutpatientOption;
                } else if (type === 'catastrophe') {
                    updatedPlan.catastropheOption = value as CorporateCatastropheOption;
                } else if (type === 'employees') {
                    updatedPlan.numberOfEmployees = Number(value);
                }
                updatedPlan.monthlyPremium = calculateCorporateMonthlyPremium(updatedPlan.outpatientOption, updatedPlan.catastropheOption);
                return updatedPlan;
            }
            return plan;
        }));
        setShowCorporateSummary(false);
    };
    
    const calculateCorporateTotal = () => {
        const total = corporatePlans.reduce((acc, plan) => acc + (plan.monthlyPremium * plan.numberOfEmployees), 0);
        setTotalCorporateMonthly(total);
        setShowCorporateSummary(true);
    };

    const totalCorporateEmployees = corporatePlans.reduce((acc, plan) => acc + plan.numberOfEmployees, 0);

  // Effect to derive premiumSummaryType from planSelection
  useEffect(() => {
    if (planSelection === INDIVIDUAL_PLAN_ID) {
      form.setValue("premiumSummaryType", "individual", { shouldValidate: true });
    } else if (planSelection === FAMILY_PLAN_ID) {
      form.setValue("premiumSummaryType", "family", { shouldValidate: true });
    } else if (planSelection === PRISON_OFFICER_PLAN_ID) {
      form.setValue("premiumSummaryType", "prison_officer", { shouldValidate: true });
    } else if (planSelection === EDUCATORS_PLAN_ID) {
        form.setValue("premiumSummaryType", "educators", { shouldValidate: true });
    } else if (planSelection === FIREFIGHTERS_PLAN_ID) {
        form.setValue("premiumSummaryType", "firefighters", { shouldValidate: true });
    } else if (planSelection === CORPORATE_PLAN_ID) {
        form.setValue("premiumSummaryType", "corporate", { shouldValidate: true });
    } else {
      form.setValue("premiumSummaryType", undefined, { shouldValidate: true });
    }
  }, [planSelection, form]);

  // Effect to manage detailed premium options & calculations
  useEffect(() => {
    let currentTotal = 0;

    switch (selectedPremiumSummaryType) {
        case "individual":
            if (individualPlanOption === "option1") currentTotal = individualOption1Total;
            else if (individualPlanOption === "option2") currentTotal = individualOption2Total;
            if (individualPlanOption) {
                if (catastropheLevel2Selected) currentTotal += PREMIUMS_INDIVIDUAL.catastropheLevel2;
                if (catastropheLevel3Selected) currentTotal += PREMIUMS_INDIVIDUAL.catastropheLevel3;
            }
            setCalculatedIndividualTotal(currentTotal);
            break;

        case "family":
            const selectedCatData = monthlyPremiumFamily.find(p => p.category === familyDependentCategory);
            if (selectedCatData && familyPlanPackage && familyPlanPackage !== 'none') {
                const opt1 = parseInt(selectedCatData.option1.replace(/Rs |,|\s/g, ''), 10);
                const opt2 = parseInt(selectedCatData.option2.replace(/Rs |,|\s/g, ''), 10);
                if (familyPlanPackage === "option1") currentTotal = opt1;
                else if (familyPlanPackage === "option2") currentTotal = opt2;
            }
            setCalculatedFamilyTotal(currentTotal);
            break;

        case "prison_officer":
            const counts = [
                { count: prisonOfficerMainMemberCount ?? 0, category: "Main Member (up to age 65)" as const },
                { count: prisonOfficerAdultDependantCount ?? 0, category: "Adult Dependant (Spouse)" as const },
                { count: prisonOfficerChildDependantCount ?? 0, category: "Child Dependant (below 18)" as const },
                { count: prisonOfficerSeniorMemberCount ?? 0, category: "Senior Members (above 65)" as const },
            ];
            if (prisonOfficerPlanOption) {
                counts.forEach(item => {
                    if (item.count > 0) {
                        const categoryPremiums = PREMIUMS_PRISON_OFFICER.categories[item.category];
                        currentTotal += item.count * (categoryPremiums[prisonOfficerPlanOption] || 0);
                    }
                });
            }
            if (prisonOfficerCatastropheCover && prisonOfficerCatastropheCover !== "None") {
                currentTotal += PREMIUMS_PRISON_OFFICER.catastrophe[prisonOfficerCatastropheCover] || 0;
            }
            setCalculatedPrisonOfficerTotal(currentTotal);
            break;
            
        case "educators":
            const selectedData = monthlyPremiumEducatorsData.find(p => p.category === educatorCategory);
            if (selectedData && educatorPlanPackage && educatorPlanPackage !== 'none') {
                if (educatorPlanPackage === "option1") currentTotal = selectedData.option1;
                else if (educatorPlanPackage === "option2") currentTotal = selectedData.option2;
            }
            setCalculatedEducatorTotal(currentTotal);
            break;

        case "firefighters":
            if (firefighterMembershipType === 'individual') {
                const numPersons = Number(firefighterIndividualPersons) || 0;
                if (numPersons >= 1) {
                    currentTotal = numPersons * (PREMIUMS_FIREFIGHTER_INDIVIDUAL.inpatient + PREMIUMS_FIREFIGHTER_INDIVIDUAL.catastropheLevel1);
                    if (firefighterIndividualOutpatient === 'option1') currentTotal += numPersons * PREMIUMS_FIREFIGHTER_INDIVIDUAL.outpatientOption1;
                    if (firefighterIndividualOutpatient === 'option2') currentTotal += numPersons * PREMIUMS_FIREFIGHTER_INDIVIDUAL.outpatientOption2;
                    if (firefighterIndividualCatastrophe2) currentTotal += numPersons * PREMIUMS_FIREFIGHTER_INDIVIDUAL.catastropheLevel2;
                    if (firefighterIndividualCatastrophe3) currentTotal += numPersons * PREMIUMS_FIREFIGHTER_INDIVIDUAL.catastropheLevel3;
                }
                setCalculatedFirefighterIndividualTotal(currentTotal);
                setCalculatedFirefighterFamilyTotal(0); // Reset other type
            } else if (firefighterMembershipType === 'family') {
                if (firefighterFamilyCategory && firefighterFamilyPackage) {
                    const categoryPremiums = PREMIUMS_FIREFIGHTER_FAMILY[firefighterFamilyCategory];
                    currentTotal = categoryPremiums ? categoryPremiums[firefighterFamilyPackage] : 0;
                }
                setCalculatedFirefighterFamilyTotal(currentTotal);
                setCalculatedFirefighterIndividualTotal(0); // Reset other type
            } else {
                 setCalculatedFirefighterIndividualTotal(0);
                 setCalculatedFirefighterFamilyTotal(0);
            }
            break;

        default:
            // Reset all totals if no plan is selected
            setCalculatedIndividualTotal(0);
            setCalculatedFamilyTotal(0);
            setCalculatedPrisonOfficerTotal(0);
            setCalculatedEducatorTotal(0);
            setCalculatedFirefighterIndividualTotal(0);
            setCalculatedFirefighterFamilyTotal(0);
            setCorporatePlans([]);
            setTotalCorporateMonthly(0);
            setShowCorporateSummary(false);
            break;
    }
  }, [
    selectedPremiumSummaryType, 
    individualPlanOption, catastropheLevel2Selected, catastropheLevel3Selected,
    familyDependentCategory, familyPlanPackage,
    prisonOfficerPlanOption, prisonOfficerCatastropheCover, prisonOfficerMainMemberCount, prisonOfficerAdultDependantCount, prisonOfficerChildDependantCount, prisonOfficerSeniorMemberCount,
    educatorCategory, educatorPlanPackage,
    firefighterMembershipType, firefighterIndividualPersons, firefighterIndividualOutpatient, firefighterIndividualCatastrophe2, firefighterIndividualCatastrophe3,
    firefighterFamilyCategory, firefighterFamilyPackage,
  ]);


  async function onSubmit(values: HealthRenewalPageValues) {
    setIsSubmitting(true);
    console.log("General Health Renewal Form Values:", values);
    await new Promise(resolve => setTimeout(resolve, 1000));
    toast({
      title: "Renewal Request Submitted (Simulated)",
      description: "Your health insurance renewal application has been received. This is a demonstration and no data was saved.",
      variant: "default",
    });
    form.reset(); 
    setIsSubmitting(false);
  }

  function handleGenericSelectionsSubmit(planName: string, selections: object) {
      console.log(`${planName} Selections:`, selections);
      toast({
          title: "Selections Noted",
          description: `Your ${planName} option selections have been noted.`,
          variant: "default",
      });
  }

  function handleCorporateSelectionsSubmit() {
    console.log("Corporate Selections:", {
        plans: corporatePlans,
        totalMonthly: totalCorporateMonthly,
        totalAnnual: totalCorporateMonthly * 12,
        totalEmployees: totalCorporateEmployees,
    });
    toast({
      title: "Corporate Selections Noted",
      description: "Your corporate plan configurations have been noted.",
      variant: "default",
    });
  }

  return (
    <div className="bg-black text-white min-h-[calc(100vh-var(--header-height)-var(--footer-height))] py-16 flex items-center justify-center" style={{'--header-height': '56px', '--footer-height': '180px'} as React.CSSProperties}>
      <div className="container mx-auto px-4 max-w-2xl">
        <Card className="bg-gray-900 border-gray-700 text-white shadow-2xl">
          <CardHeader>
            <CardTitle className="text-3xl font-bold text-center text-primary">Health Insurance Renewal</CardTitle>
            <CardDescription className="text-center text-gray-400 pt-2">
              Please complete the form below to apply for your health insurance renewal.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                {/* --- Personal Details --- */}
                <FormField control={form.control} name="fullName" render={({ field }) => ( <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input placeholder="Enter your full name" {...field} className="bg-gray-800 border-gray-700" /></FormControl><FormMessage /></FormItem>)} />
                <FormField control={form.control} name="address" render={({ field }) => ( <FormItem><FormLabel>Full Address</FormLabel><FormControl><Input placeholder="Enter your full address" {...field} className="bg-gray-800 border-gray-700" /></FormControl><FormMessage /></FormItem>)} />
                <FormField control={form.control} name="email" render={({ field }) => ( <FormItem><FormLabel>Email Address</FormLabel><FormControl><Input type="email" placeholder="Enter your email" {...field} className="bg-gray-800 border-gray-700" /></FormControl><FormMessage /></FormItem>)} />
                <FormField control={form.control} name="phoneNumber" render={({ field }) => ( <FormItem><FormLabel>Phone Number</FormLabel><FormControl><Input type="tel" placeholder="Enter your phone number" {...field} className="bg-gray-800 border-gray-700" /></FormControl><FormMessage /></FormItem>)} />
                <FormField control={form.control} name="idNumber" render={({ field }) => ( <FormItem><FormLabel>ID Number</FormLabel><FormControl><Input placeholder="Enter your ID number" {...field} className="bg-gray-800 border-gray-700" /></FormControl><FormMessage /></FormItem>)} />
                <FormField control={form.control} name="inceptionDate" render={({ field }) => ( <FormItem><FormLabel>Inception Date</FormLabel><FormControl><Input placeholder="DD/MM/YYYY" {...field} className="bg-gray-800 border-gray-700" /></FormControl><FormMessage /></FormItem>)} />
                <FormField control={form.control} name="expiredDate" render={({ field }) => ( <FormItem><FormLabel>Expired Date</FormLabel><FormControl><Input placeholder="DD/MM/YYYY" {...field} className="bg-gray-800 border-gray-700" /></FormControl><FormMessage /></FormItem>)} />
                
                {/* --- Plan Selection Dropdown --- */}
                <FormField
                  control={form.control}
                  name="planSelection"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Plan Selection</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value || undefined}>
                        <FormControl>
                          <SelectTrigger className="bg-gray-800 border-gray-700">
                            <SelectValue placeholder="Select a plan to renew" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="bg-gray-800 text-white border-gray-700">
                          {plans.map((plan) => (
                            <SelectItem key={plan.id} value={plan.id} className="focus:bg-gray-700">{plan.title}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* --- Individual Plan Calculator --- */}
                {selectedPremiumSummaryType === "individual" && (
                  <Card className="bg-gray-800 border-gray-700 mt-4"><CardHeader><CardTitle className="text-xl text-primary">Individual Membership Premiums</CardTitle></CardHeader><CardContent className="space-y-4">
                    <FormField control={form.control} name="individualPlanOption" render={({ field }) => (<FormItem><FormControl><RadioGroup onValueChange={field.onChange} value={field.value} className="flex flex-col space-y-2">
                        <div className="flex items-center space-x-3"><RadioGroupItem value="option1" id="ind-opt1" /><Label htmlFor="ind-opt1" className="font-normal cursor-pointer text-gray-200">Option 1 – Rs {individualOption1Total.toLocaleString()}</Label></div>
                        <div className="flex items-center space-x-3"><RadioGroupItem value="option2" id="ind-opt2" /><Label htmlFor="ind-opt2" className="font-normal cursor-pointer text-gray-200">Option 2 – Rs {individualOption2Total.toLocaleString()}</Label></div>
                    </RadioGroup></FormControl><FormMessage /></FormItem>)}/>
                    <FormField control={form.control} name="catastropheLevel2Selected" render={({ field }) => (<FormItem className="flex items-center space-x-3"><Checkbox checked={field.value} onCheckedChange={field.onChange} id="cat-level2" /><Label htmlFor="cat-level2" className="font-normal cursor-pointer text-gray-200">Level 2 – Additional Rs {PREMIUMS_INDIVIDUAL.catastropheLevel2.toLocaleString()} / person</Label></FormItem>)}/>
                    <FormField control={form.control} name="catastropheLevel3Selected" render={({ field }) => (<FormItem className="flex items-center space-x-3"><Checkbox checked={field.value} onCheckedChange={field.onChange} id="cat-level3" /><Label htmlFor="cat-level3" className="font-normal cursor-pointer text-gray-200">Level 3 – Additional Rs {PREMIUMS_INDIVIDUAL.catastropheLevel3.toLocaleString()} / person</Label></FormItem>)}/>
                    <div className="mt-6 p-4 bg-gray-850 border border-gray-700 rounded-lg"><div className="flex justify-between items-center"><span className="text-lg font-semibold text-gray-100">Total Monthly Premium:</span><span className="text-xl font-bold text-accent">Rs {calculatedIndividualTotal.toLocaleString()}</span></div><p className="text-xs text-gray-300 mt-1">Annual policy fee of Rs 200 is not included.</p></div>
                    <Button type="button" onClick={() => handleGenericSelectionsSubmit("Individual", form.getValues())} className="w-full">Submit Individual Selections</Button>
                  </CardContent></Card>
                )}

                {/* --- Family Plan Calculator --- */}
                {selectedPremiumSummaryType === "family" && (
                  <Card className="bg-gray-800 border-gray-700 mt-4"><CardHeader><CardTitle className="text-xl text-primary">Family Scheme Premium Options</CardTitle></CardHeader><CardContent className="space-y-4">
                    <FormField control={form.control} name="familyDependentCategory" render={({ field }) => (<FormItem><FormLabel className="text-gray-200">Family Category</FormLabel><Select onValueChange={field.onChange} value={field.value || undefined}><FormControl><SelectTrigger><SelectValue placeholder="Select family category" /></SelectTrigger></FormControl><SelectContent>{familyCategoryLabels.map((cat) => (<SelectItem key={cat} value={cat}>{cat}</SelectItem>))}</SelectContent></Select><FormMessage /></FormItem>)}/>
                    <FormField control={form.control} name="familyPlanPackage" render={({ field }) => (<FormItem><FormLabel className="text-gray-200">Plan Package</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} value={field.value} className="space-y-1">
                        <div className="flex items-center space-x-3"><RadioGroupItem value="none" id="fam-pkg-none-form" /><Label htmlFor="fam-pkg-none-form" className="text-gray-200 cursor-pointer">None</Label></div>
                        <div className="flex items-center space-x-3"><RadioGroupItem value="option1" id="fam-pkg-opt1-form" /><Label htmlFor="fam-pkg-opt1-form" className="text-gray-200 cursor-pointer">Option 1</Label></div>
                        <div className="flex items-center space-x-3"><RadioGroupItem value="option2" id="fam-pkg-opt2-form" /><Label htmlFor="fam-pkg-opt2-form" className="text-gray-200 cursor-pointer">Option 2</Label></div>
                    </RadioGroup></FormControl><FormMessage /></FormItem>)}/>
                    <div className="mt-6 p-4 bg-gray-850 border border-gray-700 rounded-lg"><div className="flex justify-between items-center"><span className="text-lg font-semibold text-gray-100">Total Monthly Premium:</span><span className="text-xl font-bold text-accent">Rs {calculatedFamilyTotal.toLocaleString()}</span></div><p className="text-xs text-gray-300 mt-1">Annual policy fee of Rs 200 is not included.</p></div>
                    <Button type="button" onClick={() => handleGenericSelectionsSubmit("Family", form.getValues())} className="w-full">Submit Family Selections</Button>
                  </CardContent></Card>
                )}

                {/* --- Prison Officer Plan Calculator --- */}
                {selectedPremiumSummaryType === "prison_officer" && (
                    <Card className="bg-gray-800 border-gray-700 mt-4"><CardHeader><CardTitle className="text-xl text-primary">Prison Officer Scheme Premiums</CardTitle></CardHeader><CardContent className="space-y-4">
                        {prisonOfficerMemberCategoryFields.map(mf => (<FormField key={mf.name} control={form.control} name={mf.name} render={({ field }) => (<FormItem><FormLabel className="text-gray-200">{mf.label}</FormLabel><FormControl><Input type="number" placeholder="0" {...field} onChange={e => field.onChange(parseInt(e.target.value,10) || 0)} /></FormControl><FormMessage /></FormItem>)}/>))}
                        <FormField control={form.control} name="prisonOfficerPlanOption" render={({ field }) => (<FormItem><FormLabel className="text-gray-200">Plan Option</FormLabel><Select onValueChange={field.onChange} value={field.value || undefined}><FormControl><SelectTrigger><SelectValue placeholder="Select plan option" /></SelectTrigger></FormControl><SelectContent>{prisonOfficerPlanOptionValues.map(o => (<SelectItem key={o} value={o}>{o}</SelectItem>))}</SelectContent></Select><FormMessage /></FormItem>)}/>
                        <FormField control={form.control} name="prisonOfficerCatastropheCover" render={({ field }) => (<FormItem><FormLabel className="text-gray-200">Catastrophe Cover Level</FormLabel><Select onValueChange={field.onChange} value={field.value || "None"}><FormControl><SelectTrigger><SelectValue placeholder="Select catastrophe cover" /></SelectTrigger></FormControl><SelectContent>{prisonOfficerCatastropheCoverValues.map(l => (<SelectItem key={l} value={l}>{l}</SelectItem>))}</SelectContent></Select><FormMessage /></FormItem>)}/>
                        <div className="mt-6 p-4 bg-gray-850 border border-gray-700 rounded-lg"><div className="flex justify-between items-center"><span className="text-lg font-semibold text-gray-100">Total Monthly Premium:</span><span className="text-xl font-bold text-accent">Rs {calculatedPrisonOfficerTotal.toLocaleString()}</span></div><p className="text-xs text-gray-300 mt-1">Annual policy fee of Rs 200 is not included.</p></div>
                        <Button type="button" onClick={() => handleGenericSelectionsSubmit("Prison Officer", form.getValues())} className="w-full">Submit Prison Officer Selections</Button>
                    </CardContent></Card>
                )}
                
                {/* --- Educators Plan Calculator --- */}
                {selectedPremiumSummaryType === "educators" && (
                  <Card className="bg-gray-800 border-gray-700 mt-4"><CardHeader><CardTitle className="text-xl text-primary">Educators Scheme Premium Options</CardTitle></CardHeader><CardContent className="space-y-4">
                    <FormField control={form.control} name="educatorCategory" render={({ field }) => (<FormItem><FormLabel className="text-gray-200">Educator/Dependent Category</FormLabel><Select onValueChange={field.onChange} value={field.value || undefined}><FormControl><SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger></FormControl><SelectContent>{educatorCategoryValues.map(c => (<SelectItem key={c} value={c}>{c}</SelectItem>))}</SelectContent></Select><FormMessage /></FormItem>)}/>
                    <FormField control={form.control} name="educatorPlanPackage" render={({ field }) => (<FormItem><FormLabel className="text-gray-200">Plan Package</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} value={field.value} className="space-y-1">
                        <div className="flex items-center space-x-3"><RadioGroupItem value="none" id="edu-pkg-none-form" /><Label htmlFor="edu-pkg-none-form" className="text-gray-200 cursor-pointer">None</Label></div>
                        <div className="flex items-center space-x-3"><RadioGroupItem value="option1" id="edu-pkg-opt1-form" /><Label htmlFor="edu-pkg-opt1-form" className="text-gray-200 cursor-pointer">Option 1</Label></div>
                        <div className="flex items-center space-x-3"><RadioGroupItem value="option2" id="edu-pkg-opt2-form" /><Label htmlFor="edu-pkg-opt2-form" className="text-gray-200 cursor-pointer">Option 2</Label></div>
                    </RadioGroup></FormControl><FormMessage /></FormItem>)}/>
                    <div className="mt-6 p-4 bg-gray-850 border border-gray-700 rounded-lg"><div className="flex justify-between items-center"><span className="text-lg font-semibold text-gray-100">Total Monthly Premium:</span><span className="text-xl font-bold text-accent">Rs {calculatedEducatorTotal.toLocaleString()}</span></div><p className="text-xs text-gray-300 mt-1">Annual policy fee of Rs 200 is not included.</p></div>
                    <Button type="button" onClick={() => handleGenericSelectionsSubmit("Educator", form.getValues())} className="w-full">Submit Educator Selections</Button>
                  </CardContent></Card>
                )}

                {/* --- Firefighters Plan Calculator --- */}
                {selectedPremiumSummaryType === "firefighters" && (
                    <Card className="bg-gray-800 border-gray-700 mt-4">
                        <CardHeader><CardTitle className="text-xl text-primary">Firefighters Scheme Options</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            <FormField control={form.control} name="firefighterMembershipType" render={({ field }) => (<FormItem><FormLabel className="text-gray-200">Membership Type</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} value={field.value} className="flex space-x-4">
                                <div className="flex items-center space-x-2"><RadioGroupItem value="individual" id="ff-type-ind" /><Label htmlFor="ff-type-ind" className="text-gray-200 cursor-pointer">Individual</Label></div>
                                <div className="flex items-center space-x-2"><RadioGroupItem value="family" id="ff-type-fam" /><Label htmlFor="ff-type-fam" className="text-gray-200 cursor-pointer">Family</Label></div>
                            </RadioGroup></FormControl><FormMessage /></FormItem>)} />
                            
                            {firefighterMembershipType === 'individual' && (
                                <Card className="bg-gray-850 border-gray-700 p-4"><CardHeader><CardTitle className="text-lg text-accent">Individual Calculator</CardTitle></CardHeader><CardContent className="space-y-4">
                                    <FormField control={form.control} name="firefighterIndividualPersons" render={({ field }) => (<FormItem><FormLabel className="text-gray-200">Number of Persons</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>)} />
                                    <FormField control={form.control} name="firefighterIndividualOutpatient" render={({ field }) => (<FormItem><FormLabel className="text-gray-200">Outpatient</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} value={field.value}>
                                        <div className="flex items-center space-x-2"><RadioGroupItem value="none" id="ff-out-none" /><Label htmlFor="ff-out-none" className="text-gray-200 cursor-pointer">None</Label></div>
                                        <div className="flex items-center space-x-2"><RadioGroupItem value="option1" id="ff-out-opt1" /><Label htmlFor="ff-out-opt1" className="text-gray-200 cursor-pointer">Option 1</Label></div>
                                        <div className="flex items-center space-x-2"><RadioGroupItem value="option2" id="ff-out-opt2" /><Label htmlFor="ff-out-opt2" className="text-gray-200 cursor-pointer">Option 2</Label></div>
                                    </RadioGroup></FormControl><FormMessage /></FormItem>)} />
                                    <FormField control={form.control} name="firefighterIndividualCatastrophe2" render={({ field }) => (<FormItem className="flex items-center space-x-2"><Checkbox checked={field.value} onCheckedChange={field.onChange} id="ff-cat2" /><Label htmlFor="ff-cat2" className="text-gray-200 cursor-pointer">Add Catastrophe Lvl 2</Label></FormItem>)} />
                                    <FormField control={form.control} name="firefighterIndividualCatastrophe3" render={({ field }) => (<FormItem className="flex items-center space-x-2"><Checkbox checked={field.value} onCheckedChange={field.onChange} id="ff-cat3" /><Label htmlFor="ff-cat3" className="text-gray-200 cursor-pointer">Add Catastrophe Lvl 3</Label></FormItem>)} />
                                    <div className="mt-6 p-4 bg-gray-900 border-gray-600 rounded-lg"><div className="flex justify-between items-center"><span className="text-md font-semibold text-gray-100">Total Monthly:</span><span className="text-lg font-bold text-accent">Rs {calculatedFirefighterIndividualTotal.toLocaleString()}</span></div></div>
                                    <Button type="button" onClick={() => handleGenericSelectionsSubmit("Firefighter Individual", form.getValues())} className="w-full">Submit Individual Selections</Button>
                                </CardContent></Card>
                            )}
                            {firefighterMembershipType === 'family' && (
                                <Card className="bg-gray-850 border-gray-700 p-4"><CardHeader><CardTitle className="text-lg text-accent">Family Calculator</CardTitle></CardHeader><CardContent className="space-y-4">
                                    <FormField control={form.control} name="firefighterFamilyCategory" render={({ field }) => (<FormItem><FormLabel className="text-gray-200">Family Category</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select Category" /></SelectTrigger></FormControl><SelectContent>{firefighterFamilyCategoryValues.map(c => (<SelectItem key={c} value={c}>{c}</SelectItem>))}</SelectContent></Select><FormMessage /></FormItem>)} />
                                    <FormField control={form.control} name="firefighterFamilyPackage" render={({ field }) => (<FormItem><FormLabel className="text-gray-200">Package</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} value={field.value}>
                                        <div className="flex items-center space-x-2"><RadioGroupItem value="option1" id="ff-fam-pkg1" /><Label htmlFor="ff-fam-pkg1" className="text-gray-200 cursor-pointer">Option 1</Label></div>
                                        <div className="flex items-center space-x-2"><RadioGroupItem value="option2" id="ff-fam-pkg2" /><Label htmlFor="ff-fam-pkg2" className="text-gray-200 cursor-pointer">Option 2</Label></div>
                                    </RadioGroup></FormControl><FormMessage /></FormItem>)} />
                                    <div className="mt-6 p-4 bg-gray-900 border-gray-600 rounded-lg"><div className="flex justify-between items-center"><span className="text-md font-semibold text-gray-100">Total Monthly:</span><span className="text-lg font-bold text-accent">Rs {calculatedFirefighterFamilyTotal.toLocaleString()}</span></div></div>
                                    <Button type="button" onClick={() => handleGenericSelectionsSubmit("Firefighter Family", form.getValues())} className="w-full">Submit Family Selections</Button>
                                </CardContent></Card>
                            )}
                        </CardContent>
                    </Card>
                )}

                {/* --- Corporate Plan Calculator --- */}
                {selectedPremiumSummaryType === "corporate" && (
                    <Card className="bg-gray-800 border-gray-700 mt-4">
                        <CardHeader><CardTitle className="text-xl text-primary">Corporate Health Insurance Premium Calculator</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            <div className="overflow-x-auto">
                                <Table>
                                    <TableHeader>
                                    <TableRow>
                                        <TableHead className="text-gray-300">Outpatient Option</TableHead>
                                        <TableHead className="text-gray-300">Catastrophic Cover</TableHead>
                                        <TableHead className="text-gray-300">Employees</TableHead>
                                        <TableHead className="text-right text-gray-300">Monthly Premium (Rs)</TableHead>
                                        <TableHead className="text-right text-gray-300">Actions</TableHead>
                                    </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                    {corporatePlans.map(plan => (
                                        <TableRow key={plan.id} className="border-gray-700">
                                        <TableCell>
                                            <Select
                                                value={plan.outpatientOption}
                                                onValueChange={(value) => handleCorporateOptionChange(plan.id, 'outpatient', value)}
                                            >
                                            <SelectTrigger className="bg-gray-800 border-gray-600 w-[150px] sm:w-[200px]">
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent className="bg-gray-800 text-white border-gray-600">
                                                {Object.keys(PREMIUMS_CORPORATE.outpatient).map(opt => (
                                                <SelectItem key={opt} value={opt}>{`${opt} (Rs ${PREMIUMS_CORPORATE.outpatient[opt as CorporateOutpatientOption]})`}</SelectItem>
                                                ))}
                                            </SelectContent>
                                            </Select>
                                        </TableCell>
                                        <TableCell>
                                            <Select
                                            value={plan.catastropheOption}
                                            onValueChange={(value) => handleCorporateOptionChange(plan.id, 'catastrophe', value)}
                                            >
                                            <SelectTrigger className="bg-gray-800 border-gray-600 w-[150px] sm:w-[200px]">
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent className="bg-gray-800 text-white border-gray-600">
                                                {Object.keys(PREMIUMS_CORPORATE.catastrophe).map(level => (
                                                <SelectItem key={level} value={level}>{`${level} (Rs ${PREMIUMS_CORPORATE.catastrophe[level as CorporateCatastropheOption]})`}</SelectItem>
                                                ))}
                                            </SelectContent>
                                            </Select>
                                        </TableCell>
                                        <TableCell>
                                            <Select
                                                value={String(plan.numberOfEmployees)}
                                                onValueChange={(value) => handleCorporateOptionChange(plan.id, 'employees', Number(value))}
                                                >
                                                <SelectTrigger className="bg-gray-800 border-gray-600 w-[100px]">
                                                    <SelectValue />
                                                </SelectTrigger>
                                                <SelectContent className="bg-gray-800 text-white border-gray-600 max-h-[20rem]">
                                                    {Array.from({ length: 1001 }, (_, i) => (
                                                    <SelectItem key={i} value={String(i)}>{i}</SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </TableCell>
                                        <TableCell className="text-right font-mono text-gray-300">{(plan.monthlyPremium * plan.numberOfEmployees).toLocaleString()}</TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="destructive" size="icon" onClick={() => removeCorporatePlan(plan.id)}>
                                                <X className="h-4 w-4" />
                                                <span className="sr-only">Remove Plan</span>
                                            </Button>
                                        </TableCell>
                                        </TableRow>
                                    ))}
                                    {corporatePlans.length === 0 && (
                                        <TableRow>
                                            <TableCell colSpan={5} className="text-center text-gray-500 py-8">
                                                Click "Add Plan" to start building a quote.
                                            </TableCell>
                                        </TableRow>
                                    )}
                                    </TableBody>
                                </Table>
                            </div>

                            <div className="flex justify-center mt-6">
                            <Button type="button" onClick={addCorporatePlan}>
                                <Plus className="mr-2 h-4 w-4" /> Add Plan
                            </Button>
                            </div>
                            
                            <div className="flex justify-center mt-6">
                                <Button type="button" onClick={calculateCorporateTotal} size="lg" disabled={corporatePlans.length === 0}>
                                    <Calculator className="mr-2 h-5 w-5" /> Calculate Total Premium
                                </Button>
                            </div>

                            {showCorporateSummary && totalCorporateMonthly > 0 && (
                                <div className="mt-8 pt-6 border-t border-gray-700 bg-gray-800/50 p-6 rounded-lg">
                                    <h3 className="text-xl font-bold text-center text-primary mb-4">Total Estimated Cost</h3>
                                    <ul className="space-y-2 text-lg text-gray-200">
                                        <li className="flex justify-between">
                                            <span>Total Number of Employees:</span>
                                            <span className="font-bold text-accent">{totalCorporateEmployees.toLocaleString()}</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Total Monthly Premium:</span>
                                            <span className="font-bold text-accent">Rs {totalCorporateMonthly.toLocaleString()}</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span>Total Annual Premium:</span>
                                            <span className="font-bold text-accent">Rs {(totalCorporateMonthly * 12).toLocaleString()}</span>
                                        </li>
                                    </ul>
                                </div>
                            )}

                            <Button type="button" onClick={handleCorporateSelectionsSubmit} className="w-full mt-4" disabled={corporatePlans.length === 0}>
                              Submit Corporate Selections
                            </Button>
                        </CardContent>
                    </Card>
                )}
                
                <Separator className="my-8 bg-gray-700" />

                <Button type="submit" className="w-full bg-gradient-to-r from-[hsl(var(--btn-gradient-start))] to-[hsl(var(--btn-gradient-end))] text-primary-foreground" size="lg" disabled={isSubmitting}>
                  {isSubmitting ? "Submitting..." : "Submit Renewal Application"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
        <div className="mt-8 text-center">
            <Button variant="outline" onClick={() => router.back()} className="bg-gray-800 hover:bg-gray-700 border-gray-700 text-white">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
            </Button>
        </div>
      </div>
    </div>
  );
}
