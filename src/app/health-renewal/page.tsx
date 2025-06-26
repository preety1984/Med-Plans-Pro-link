'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import React, { useState, useEffect } from 'react';
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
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
import { renewalFormSchema, type RenewalFormValues, prisonOfficerPlanOptionValues, prisonOfficerCatastropheCoverValues, educatorCategoryValues } from "@/schemas/renewalFormSchema";
import { plans } from '@/lib/plansData';
import { ArrowLeft } from "lucide-react";
import { Separator } from "@/components/ui/separator";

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

// Family Premiums (Only Main Member relevant now)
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


// --- Plan IDs for easier checking ---
const INDIVIDUAL_PLAN_ID = "individual-medical-health-insurance";
const FAMILY_PLAN_ID = "family-floater-health-insurance";
const PRISON_OFFICER_PLAN_ID = "prison-officers-health-insurance";
const EDUCATORS_PLAN_ID = "educators-health-insurance";


export default function HealthRenewalPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [calculatedIndividualTotal, setCalculatedIndividualTotal] = useState(0);
  const [calculatedFamilyTotal, setCalculatedFamilyTotal] = useState(0);
  const [calculatedPrisonOfficerTotal, setCalculatedPrisonOfficerTotal] = useState(0);
  const [calculatedEducatorTotal, setCalculatedEducatorTotal] = useState(0);

  const form = useForm<RenewalFormValues>({
    resolver: zodResolver(renewalFormSchema),
    defaultValues: {
      fullName: "",
      address: "",
      email: "",
      phoneNumber: "",
      planSelection: undefined, // Start with undefined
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
    },
  });

  const planSelection = form.watch("planSelection");
  const selectedPremiumSummaryType = form.watch("premiumSummaryType");

  // Individual plan watchers
  const individualPlanOption = form.watch("individualPlanOption");
  const catastropheLevel2Selected = form.watch("catastropheLevel2Selected");
  const catastropheLevel3Selected = form.watch("catastropheLevel3Selected");

  // Family plan watchers
  const familyDependentCategory = form.watch("familyDependentCategory");
  const familyPlanPackage = form.watch("familyPlanPackage");

  // Prison Officer plan watchers
  const prisonOfficerMainMemberCount = form.watch("prisonOfficerMainMemberCount");
  const prisonOfficerAdultDependantCount = form.watch("prisonOfficerAdultDependantCount");
  const prisonOfficerChildDependantCount = form.watch("prisonOfficerChildDependantCount");
  const prisonOfficerSeniorMemberCount = form.watch("prisonOfficerSeniorMemberCount");
  const prisonOfficerPlanOption = form.watch("prisonOfficerPlanOption");
  const prisonOfficerCatastropheCover = form.watch("prisonOfficerCatastropheCover");

  // Educator plan watchers
  const educatorCategory = form.watch("educatorCategory");
  const educatorPlanPackage = form.watch("educatorPlanPackage");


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
    }
     else {
      form.setValue("premiumSummaryType", undefined, { shouldValidate: true });
    }
  }, [planSelection, form]);

  // Effect to manage detailed premium options & calculations based on derived premiumSummaryType
  useEffect(() => {
    // Reset all plan-specific fields and totals first
    form.setValue("individualPlanOption", undefined);
    form.setValue("catastropheLevel2Selected", false);
    form.setValue("catastropheLevel3Selected", false);
    setCalculatedIndividualTotal(0);

    form.setValue("familyDependentCategory", undefined);
    form.setValue("familyPlanPackage", "none");
    setCalculatedFamilyTotal(0);
    
    form.setValue("prisonOfficerMainMemberCount", 0);
    form.setValue("prisonOfficerAdultDependantCount", 0);
    form.setValue("prisonOfficerChildDependantCount", 0);
    form.setValue("prisonOfficerSeniorMemberCount", 0);
    form.setValue("prisonOfficerPlanOption", undefined);
    form.setValue("prisonOfficerCatastropheCover", "None");
    setCalculatedPrisonOfficerTotal(0);

    form.setValue("educatorCategory", undefined);
    form.setValue("educatorPlanPackage", "none");
    setCalculatedEducatorTotal(0);


    if (selectedPremiumSummaryType === "individual") {
        let currentTotal = 0;
        if (individualPlanOption === "option1") currentTotal = individualOption1Total;
        else if (individualPlanOption === "option2") currentTotal = individualOption2Total;
        
        if (individualPlanOption) { // Only add catastrophe if a base plan is selected
            if (catastropheLevel2Selected) currentTotal += PREMIUMS_INDIVIDUAL.catastropheLevel2;
            if (catastropheLevel3Selected) currentTotal += PREMIUMS_INDIVIDUAL.catastropheLevel3;
        }
        setCalculatedIndividualTotal(currentTotal);

    } else if (selectedPremiumSummaryType === "family") {
        const selectedCatData = monthlyPremiumFamily.find(p => p.category === familyDependentCategory);
        let currentFamTotal = 0;
        if (selectedCatData && familyPlanPackage && familyPlanPackage !== 'none') {
            const opt1 = parseInt(selectedCatData.option1.replace(/Rs |,|\s/g, ''), 10);
            const opt2 = parseInt(selectedCatData.option2.replace(/Rs |,|\s/g, ''), 10);
            if (familyPlanPackage === "option1") currentFamTotal = opt1;
            else if (familyPlanPackage === "option2") currentFamTotal = opt2;
        }
        setCalculatedFamilyTotal(currentFamTotal);
    } else if (selectedPremiumSummaryType === "prison_officer") {
        let currentPOTotal = 0;
        const counts = [
            { count: prisonOfficerMainMemberCount ?? 0, category: "Main Member (up to age 65)" as keyof typeof PREMIUMS_PRISON_OFFICER.categories },
            { count: prisonOfficerAdultDependantCount ?? 0, category: "Adult Dependant (Spouse)" as keyof typeof PREMIUMS_PRISON_OFFICER.categories },
            { count: prisonOfficerChildDependantCount ?? 0, category: "Child Dependant (below 18)" as keyof typeof PREMIUMS_PRISON_OFFICER.categories },
            { count: prisonOfficerSeniorMemberCount ?? 0, category: "Members above 65 years old" as keyof typeof PREMIUMS_PRISON_OFFICER.categories },
        ];

        if (prisonOfficerPlanOption) {
            counts.forEach(item => {
                if (item.count > 0) {
                    const categoryPremiums = PREMIUMS_PRISON_OFFICER.categories[item.category];
                    if (categoryPremiums) {
                         currentPOTotal += item.count * (categoryPremiums[prisonOfficerPlanOption] || 0);
                    }
                }
            });
        }
        
        if (prisonOfficerCatastropheCover && prisonOfficerCatastropheCover !== "None") {
            currentPOTotal += PREMIUMS_PRISON_OFFICER.catastrophe[prisonOfficerCatastropheCover] || 0;
        }
        setCalculatedPrisonOfficerTotal(currentPOTotal);
    } else if (selectedPremiumSummaryType === "educators") {
        const selectedData = monthlyPremiumEducatorsData.find(p => p.category === educatorCategory);
        let currentEduTotal = 0;
        if (selectedData && educatorPlanPackage && educatorPlanPackage !== 'none') {
            if (educatorPlanPackage === "option1") currentEduTotal = selectedData.option1;
            else if (educatorPlanPackage === "option2") currentEduTotal = selectedData.option2;
        }
        setCalculatedEducatorTotal(currentEduTotal);
    }
  }, [
    selectedPremiumSummaryType, 
    individualPlanOption, 
    catastropheLevel2Selected, 
    catastropheLevel3Selected, 
    familyDependentCategory, 
    familyPlanPackage,
    prisonOfficerMainMemberCount,
    prisonOfficerAdultDependantCount,
    prisonOfficerChildDependantCount,
    prisonOfficerSeniorMemberCount,
    prisonOfficerPlanOption,
    prisonOfficerCatastropheCover,
    educatorCategory,
    educatorPlanPackage,
    form // form instance itself
  ]);


  async function onSubmit(values: RenewalFormValues) {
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

  function handleIndividualSelectionsSubmit() {
    const selections = {
      individualPlanOption: form.getValues("individualPlanOption"),
      catastropheLevel2Selected: form.getValues("catastropheLevel2Selected"),
      catastropheLevel3Selected: form.getValues("catastropheLevel3Selected"),
      calculatedTotal: calculatedIndividualTotal,
    };
    console.log("Individual Selections:", selections);
    if (!form.getValues("individualPlanOption")) {
        toast({
            title: "Selection Incomplete",
            description: "Please select an Individual Membership Premium option (Option 1 or Option 2).",
            variant: "destructive",
        });
        return;
    }
    toast({
      title: "Selections Submitted",
      description: "Your individual health insurance option selections have been noted.",
      variant: "default",
    });
  }

  function handleFamilySelectionsSubmit() {
    const selections = {
      familyDependentCategory: form.getValues("familyDependentCategory"),
      familyPlanPackage: form.getValues("familyPlanPackage"),
      calculatedTotal: calculatedFamilyTotal,
    };
    console.log("Family Selections:", selections);
    if (!form.getValues("familyDependentCategory") || form.getValues("familyPlanPackage") === 'none') {
        toast({
            title: "Selection Incomplete",
            description: "Please select a Family Category and a Plan Package.",
            variant: "destructive",
        });
        return;
    }
    toast({
      title: "Family Selections Submitted",
      description: "Your family health insurance option selections have been noted.",
      variant: "default",
    });
  }
  
  function handleEducatorSelectionsSubmit() {
    const selections = {
      educatorCategory: form.getValues("educatorCategory"),
      educatorPlanPackage: form.getValues("educatorPlanPackage"),
      calculatedTotal: calculatedEducatorTotal,
    };
    console.log("Educator Selections:", selections);
    if (!form.getValues("educatorCategory") || form.getValues("educatorPlanPackage") === 'none') {
        toast({
            title: "Selection Incomplete",
            description: "Please select an Educator Category and a Plan Package.",
            variant: "destructive",
        });
        return;
    }
    toast({
      title: "Educator Selections Submitted",
      description: "Your educator health insurance option selections have been noted.",
      variant: "default",
    });
  }

  function handlePrisonOfficerSelectionsSubmit() {
    const values = form.getValues();
    const selections = {
      prisonOfficerMainMemberCount: values.prisonOfficerMainMemberCount,
      prisonOfficerAdultDependantCount: values.prisonOfficerAdultDependantCount,
      prisonOfficerChildDependantCount: values.prisonOfficerChildDependantCount,
      prisonOfficerSeniorMemberCount: values.prisonOfficerSeniorMemberCount,
      prisonOfficerPlanOption: values.prisonOfficerPlanOption,
      prisonOfficerCatastropheCover: values.prisonOfficerCatastropheCover,
      calculatedTotal: calculatedPrisonOfficerTotal,
    };
    console.log("Prison Officer Selections:", selections);
    if (!values.prisonOfficerPlanOption) {
        toast({
            title: "Selection Incomplete",
            description: "Please select a Prison Officer Plan Option.",
            variant: "destructive",
        });
        return;
    }
    const totalMembers = (values.prisonOfficerMainMemberCount || 0) +
                         (values.prisonOfficerAdultDependantCount || 0) +
                         (values.prisonOfficerChildDependantCount || 0) +
                         (values.prisonOfficerSeniorMemberCount || 0);
    if (totalMembers === 0) {
        toast({
            title: "Selection Incomplete",
            description: "Please specify at least one member for the Prison Officer plan.",
            variant: "destructive",
        });
        return;
    }
    toast({
      title: "Selections Submitted",
      description: "Your Prison Officer health insurance option selections have been noted.",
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
                <FormField
                  control={form.control}
                  name="fullName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter your full name" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="address"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Address</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter your full address" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="Enter your email address" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phoneNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone Number</FormLabel>
                      <FormControl>
                        <Input type="tel" placeholder="Enter your phone number" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="planSelection"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Plan Selection</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value || undefined}>
                        <FormControl>
                          <SelectTrigger className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary">
                            <SelectValue placeholder="Select a plan to renew" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="bg-gray-800 text-white border-gray-700">
                          {plans.map((plan) => (
                            <SelectItem key={plan.id} value={plan.id} className="hover:bg-gray-700 focus:bg-gray-700">
                              {plan.title}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {selectedPremiumSummaryType === "individual" && (
                  <div className="space-y-6">
                    <Card className="bg-gray-800 border-gray-700 mt-4">
                      <CardHeader>
                        <CardTitle className="text-xl text-primary">Individual Membership Premiums</CardTitle>
                        <CardDescription className="text-gray-400">Per Person (Incl. Inpatient, Outpatient, Cat. Lvl 1)</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <FormField
                          control={form.control}
                          name="individualPlanOption"
                          render={({ field }) => (
                            <FormItem className="space-y-3">
                              <FormControl>
                                <RadioGroup
                                  onValueChange={field.onChange}
                                  value={field.value}
                                  className="flex flex-col space-y-2"
                                >
                                  <FormItem className="flex items-center space-x-3">
                                    <FormControl><RadioGroupItem value="option1" id="ind-opt1" className="border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground" /></FormControl>
                                    <FormLabel htmlFor="ind-opt1" className="font-normal text-gray-300 cursor-pointer">Option 1 – Rs {individualOption1Total.toLocaleString()}</FormLabel>
                                  </FormItem>
                                  <FormItem className="flex items-center space-x-3">
                                    <FormControl><RadioGroupItem value="option2" id="ind-opt2" className="border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground" /></FormControl>
                                    <FormLabel htmlFor="ind-opt2" className="font-normal text-gray-300 cursor-pointer">Option 2 – Rs {individualOption2Total.toLocaleString()}</FormLabel>
                                  </FormItem>
                                </RadioGroup>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </CardContent>
                    </Card>

                    <Card className="bg-gray-800 border-gray-700 mt-4">
                      <CardHeader>
                        <CardTitle className="text-xl text-primary">Catastrophe Cover (Optional Add-ons)</CardTitle>
                         <CardDescription className="text-sm text-gray-400">
                          Level 1 (Rs {PREMIUMS_INDIVIDUAL.catastropheLevel1.toLocaleString()}/person) is compulsory and included in the main premium choices above.
                          <br />
                          Levels 2 and 3 are optional additions per person.
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <FormField
                          control={form.control}
                          name="catastropheLevel2Selected"
                          render={({ field }) => (
                            <FormItem className="flex flex-row items-center space-x-3">
                              <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} id="cat-level2" className="border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground" /></FormControl>
                              <FormLabel htmlFor="cat-level2" className="font-normal text-gray-300 cursor-pointer">Level 2 – Additional Rs {PREMIUMS_INDIVIDUAL.catastropheLevel2.toLocaleString()} / person</FormLabel>
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="catastropheLevel3Selected"
                          render={({ field }) => (
                            <FormItem className="flex flex-row items-center space-x-3">
                              <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} id="cat-level3" className="border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground" /></FormControl>
                              <FormLabel htmlFor="cat-level3" className="font-normal text-gray-300 cursor-pointer">Level 3 – Additional Rs {PREMIUMS_INDIVIDUAL.catastropheLevel3.toLocaleString()} / person</FormLabel>
                            </FormItem>
                          )}
                        />
                      </CardContent>
                    </Card>

                    {selectedPremiumSummaryType === "individual" && (
                      <div className="mt-6 p-4 bg-gray-850 border border-gray-700 rounded-lg shadow-md">
                        <div className="flex justify-between items-center">
                          <span className="text-lg font-semibold text-gray-200">Estimated Total Monthly Premium:</span>
                          <span className="text-xl font-bold text-accent">
                            Rs {calculatedIndividualTotal.toLocaleString()}
                          </span>
                        </div>
                         <p className="text-xs text-gray-400 mt-1">
                            Annual policy fee of Rs 200 is not included.
                        </p>
                      </div>
                    )}

                    <Button type="button" onClick={handleIndividualSelectionsSubmit} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground shadow-md hover:shadow-lg rounded-md mt-4">
                      Submit Individual Selections
                    </Button>
                  </div>
                )}

                {selectedPremiumSummaryType === "family" && (
                  <div className="space-y-6">
                    <Card className="bg-gray-800 border-gray-700 mt-4">
                        <CardHeader>
                            <CardTitle className="text-xl text-primary">Family Scheme Premium Options</CardTitle>
                            <CardDescription className="text-gray-400">Select your family category and plan package.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <FormField
                                control={form.control}
                                name="familyDependentCategory"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Family Category</FormLabel>
                                        <Select onValueChange={field.onChange} value={field.value || undefined}>
                                            <FormControl>
                                                <SelectTrigger className="bg-gray-700 border-gray-600 placeholder-gray-400">
                                                    <SelectValue placeholder="Select family category" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent className="bg-gray-800 text-white border-gray-700">
                                                {familyCategoryLabels.map((category) => (
                                                    <SelectItem key={category} value={category} className="hover:bg-gray-700 focus:bg-gray-700">
                                                        {category}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="familyPlanPackage"
                                render={({ field }) => (
                                    <FormItem className="space-y-2">
                                        <FormLabel>Plan Package</FormLabel>
                                        <FormControl>
                                            <RadioGroup
                                                onValueChange={field.onChange}
                                                value={field.value}
                                                className="flex flex-col space-y-1"
                                            >
                                                <FormItem className="flex items-center space-x-3">
                                                    <FormControl><RadioGroupItem value="none" id="fam-pkg-none-form" className="border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground" /></FormControl>
                                                    <FormLabel htmlFor="fam-pkg-none-form" className="font-normal text-gray-300 cursor-pointer">None</FormLabel>
                                                </FormItem>
                                                <FormItem className="flex items-center space-x-3">
                                                    <FormControl><RadioGroupItem value="option1" id="fam-pkg-opt1-form" className="border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground" /></FormControl>
                                                    <FormLabel htmlFor="fam-pkg-opt1-form" className="font-normal text-gray-300 cursor-pointer">Option 1</FormLabel>
                                                </FormItem>
                                                <FormItem className="flex items-center space-x-3">
                                                    <FormControl><RadioGroupItem value="option2" id="fam-pkg-opt2-form" className="border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground" /></FormControl>
                                                    <FormLabel htmlFor="fam-pkg-opt2-form" className="font-normal text-gray-300 cursor-pointer">Option 2</FormLabel>
                                                </FormItem>
                                            </RadioGroup>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </CardContent>
                    </Card>
                    
                    {selectedPremiumSummaryType === "family" && (
                      <div className="mt-6 p-4 bg-gray-850 border border-gray-700 rounded-lg shadow-md">
                        <div className="flex justify-between items-center">
                          <span className="text-lg font-semibold text-gray-200">Estimated Total Monthly Premium:</span>
                          <span className="text-xl font-bold text-accent">
                            Rs {calculatedFamilyTotal.toLocaleString()}
                          </span>
                        </div>
                         <p className="text-xs text-gray-400 mt-1">
                            Annual policy fee of Rs 200 is not included.
                        </p>
                      </div>
                    )}

                     <Button type="button" onClick={handleFamilySelectionsSubmit} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground shadow-md hover:shadow-lg rounded-md mt-4">
                      Submit Family Selections
                    </Button>
                  </div>
                )}

                {selectedPremiumSummaryType === "prison_officer" && (
                    <div className="space-y-6">
                        <Card className="bg-gray-800 border-gray-700 mt-4">
                            <CardHeader>
                                <CardTitle className="text-xl text-primary">Prison Officer Scheme Premiums</CardTitle>
                                <CardDescription className="text-gray-400">Specify member counts and select plan options.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {prisonOfficerMemberCategoryFields.map(memberField => (
                                    <FormField
                                        key={memberField.name}
                                        control={form.control}
                                        name={memberField.name}
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>{memberField.label}</FormLabel>
                                                <FormControl>
                                                    <Input 
                                                        type="number" 
                                                        placeholder="0" 
                                                        {...field} 
                                                        onChange={e => field.onChange(parseInt(e.target.value, 10) || 0)}
                                                        className="bg-gray-700 border-gray-600 placeholder-gray-400" 
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                ))}
                                <FormField
                                    control={form.control}
                                    name="prisonOfficerPlanOption"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Plan Option</FormLabel>
                                            <Select onValueChange={field.onChange} value={field.value || undefined}>
                                                <FormControl>
                                                    <SelectTrigger className="bg-gray-700 border-gray-600 placeholder-gray-400">
                                                        <SelectValue placeholder="Select plan option" />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent className="bg-gray-800 text-white border-gray-700">
                                                    {prisonOfficerPlanOptionValues.map(option => (
                                                        <SelectItem key={option} value={option} className="hover:bg-gray-700 focus:bg-gray-700">{option}</SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="prisonOfficerCatastropheCover"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Catastrophe Cover Level</FormLabel>
                                            <Select onValueChange={field.onChange} value={field.value || "None"}>
                                                <FormControl>
                                                    <SelectTrigger className="bg-gray-700 border-gray-600 placeholder-gray-400">
                                                        <SelectValue placeholder="Select catastrophe cover" />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent className="bg-gray-800 text-white border-gray-700">
                                                    {prisonOfficerCatastropheCoverValues.map(level => (
                                                        <SelectItem key={level} value={level} className="hover:bg-gray-700 focus:bg-gray-700">{level}</SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </CardContent>
                        </Card>
                         {selectedPremiumSummaryType === "prison_officer" && (
                            <div className="mt-6 p-4 bg-gray-850 border border-gray-700 rounded-lg shadow-md">
                                <div className="flex justify-between items-center">
                                <span className="text-lg font-semibold text-gray-200">Estimated Total Monthly Premium:</span>
                                <span className="text-xl font-bold text-accent">
                                    Rs {calculatedPrisonOfficerTotal.toLocaleString()}
                                </span>
                                </div>
                                <p className="text-xs text-gray-400 mt-1">
                                    Annual policy fee of Rs 200 is not included.
                                </p>
                            </div>
                        )}
                        <Button type="button" onClick={handlePrisonOfficerSelectionsSubmit} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground shadow-md hover:shadow-lg rounded-md mt-4">
                            Submit Prison Officer Selections
                        </Button>
                    </div>
                )}

                {selectedPremiumSummaryType === "educators" && (
                  <div className="space-y-6">
                    <Card className="bg-gray-800 border-gray-700 mt-4">
                        <CardHeader>
                            <CardTitle className="text-xl text-primary">Educators Scheme Premium Options</CardTitle>
                            <CardDescription className="text-gray-400">Select your member category and plan package.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <FormField
                                control={form.control}
                                name="educatorCategory"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Educator/Dependent Category</FormLabel>
                                        <Select onValueChange={field.onChange} value={field.value || undefined}>
                                            <FormControl>
                                                <SelectTrigger className="bg-gray-700 border-gray-600 placeholder-gray-400">
                                                    <SelectValue placeholder="Select category" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent className="bg-gray-800 text-white border-gray-700">
                                                {educatorCategoryLabels.map((category) => (
                                                    <SelectItem key={category} value={category} className="hover:bg-gray-700 focus:bg-gray-700">
                                                        {category}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="educatorPlanPackage"
                                render={({ field }) => (
                                    <FormItem className="space-y-2">
                                        <FormLabel>Plan Package</FormLabel>
                                        <FormControl>
                                            <RadioGroup
                                                onValueChange={field.onChange}
                                                value={field.value}
                                                className="flex flex-col space-y-1"
                                            >
                                                <FormItem className="flex items-center space-x-3">
                                                    <FormControl><RadioGroupItem value="none" id="edu-pkg-none-form" className="border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground" /></FormControl>
                                                    <FormLabel htmlFor="edu-pkg-none-form" className="font-normal text-gray-300 cursor-pointer">None</FormLabel>
                                                </FormItem>
                                                <FormItem className="flex items-center space-x-3">
                                                    <FormControl><RadioGroupItem value="option1" id="edu-pkg-opt1-form" className="border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground" /></FormControl>
                                                    <FormLabel htmlFor="edu-pkg-opt1-form" className="font-normal text-gray-300 cursor-pointer">Option 1</FormLabel>
                                                </FormItem>
                                                <FormItem className="flex items-center space-x-3">
                                                    <FormControl><RadioGroupItem value="option2" id="edu-pkg-opt2-form" className="border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground" /></FormControl>
                                                    <FormLabel htmlFor="edu-pkg-opt2-form" className="font-normal text-gray-300 cursor-pointer">Option 2</FormLabel>
                                                </FormItem>
                                            </RadioGroup>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </CardContent>
                    </Card>
                    
                    {selectedPremiumSummaryType === "educators" && (
                      <div className="mt-6 p-4 bg-gray-850 border border-gray-700 rounded-lg shadow-md">
                        <div className="flex justify-between items-center">
                          <span className="text-lg font-semibold text-gray-200">Estimated Total Monthly Premium:</span>
                          <span className="text-xl font-bold text-accent">
                            Rs {calculatedEducatorTotal.toLocaleString()}
                          </span>
                        </div>
                         <p className="text-xs text-gray-400 mt-1">
                            Annual policy fee of Rs 200 is not included.
                        </p>
                      </div>
                    )}

                     <Button type="button" onClick={handleEducatorSelectionsSubmit} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground shadow-md hover:shadow-lg rounded-md mt-4">
                      Submit Educator Selections
                    </Button>
                  </div>
                )}
                
                <Separator className="my-8 bg-gray-700" />

                <Button type="submit" className="w-full bg-gradient-to-r from-[hsl(var(--btn-gradient-start))] to-[hsl(var(--btn-gradient-end))] text-primary-foreground hover:from-[hsl(var(--btn-gradient-start-hover))] hover:to-[hsl(var(--btn-gradient-end-hover))] shadow-md hover:shadow-lg rounded-md" size="lg" disabled={isSubmitting}>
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
