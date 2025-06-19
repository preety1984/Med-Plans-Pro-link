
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
import { renewalFormSchema, type RenewalFormValues } from "@/schemas/renewalFormSchema";
import { plans } from '@/lib/plansData';
import { ArrowLeft } from "lucide-react";
import { Separator } from "@/components/ui/separator";

// Premium data
const PREMIUMS_INDIVIDUAL = {
  inpatient: 513,
  outpatientOption1: 638,
  outpatientOption2: 819,
  catastropheLevel1: 400, // Compulsory, included in individualOption totals
  catastropheLevel2: 575, // Optional add-on
  catastropheLevel3: 675, // Optional add-on
};

const individualOption1Total = PREMIUMS_INDIVIDUAL.inpatient + PREMIUMS_INDIVIDUAL.outpatientOption1 + PREMIUMS_INDIVIDUAL.catastropheLevel1;
const individualOption2Total = PREMIUMS_INDIVIDUAL.inpatient + PREMIUMS_INDIVIDUAL.outpatientOption2 + PREMIUMS_INDIVIDUAL.catastropheLevel1;

const monthlyPremiumFamily = [
  { category: "Main Member", option1: "Rs 1,875", option2: "Rs 2,625" },
  { category: "Main Member + 1 Dependent", option1: "Rs 2,625", option2: "Rs 3,675" },
  { category: "Main Member + 2 Dependents", option1: "Rs 3,000", option2: "Rs 4,200" },
  { category: "Main Member + 3 Dependents", option1: "Rs 3,750", option2: "Rs 5,250" },
  { category: "Main Member + 4 Dependents", option1: "Rs 4,031", option2: "Rs 5,644" },
  { category: "Main Member + 5 Dependents", option1: "Rs 4,125", option2: "Rs 5,775" },
];
const familyCategoryLabels = monthlyPremiumFamily.map(item => item.category);

// Plan IDs for easier checking
const INDIVIDUAL_PLAN_ID = "individual-medical-health-insurance";
const FAMILY_PLAN_ID = "family-floater-health-insurance";


export default function HealthRenewalPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [calculatedIndividualTotal, setCalculatedIndividualTotal] = useState(0);
  const [calculatedFamilyTotal, setCalculatedFamilyTotal] = useState(0);

  const form = useForm<RenewalFormValues>({
    resolver: zodResolver(renewalFormSchema),
    defaultValues: {
      fullName: "",
      address: "",
      email: "",
      phoneNumber: "",
      planSelection: "",
      premiumSummaryType: undefined,
      individualPlanOption: undefined,
      catastropheLevel2Selected: false,
      catastropheLevel3Selected: false,
      familyDependentCategory: undefined,
      familyPlanPackage: "none",
    },
  });

  const planSelection = form.watch("planSelection");
  const selectedPremiumSummaryType = form.watch("premiumSummaryType");
  const individualPlanOption = form.watch("individualPlanOption");
  const catastropheLevel2Selected = form.watch("catastropheLevel2Selected");
  const catastropheLevel3Selected = form.watch("catastropheLevel3Selected");
  const familyDependentCategory = form.watch("familyDependentCategory");
  const familyPlanPackage = form.watch("familyPlanPackage");

  // Effect to derive premiumSummaryType from planSelection
  useEffect(() => {
    if (planSelection === INDIVIDUAL_PLAN_ID) {
      form.setValue("premiumSummaryType", "individual", { shouldValidate: true });
    } else if (planSelection === FAMILY_PLAN_ID) {
      form.setValue("premiumSummaryType", "family", { shouldValidate: true });
    } else {
      form.setValue("premiumSummaryType", undefined, { shouldValidate: true });
    }
  }, [planSelection, form]);

  // Effect to manage detailed premium options based on derived premiumSummaryType
  useEffect(() => {
    if (selectedPremiumSummaryType === "individual") {
        form.setValue("familyDependentCategory", undefined);
        form.setValue("familyPlanPackage", "none");
        setCalculatedFamilyTotal(0);

        let currentTotal = 0;
        if (individualPlanOption === "option1") currentTotal = individualOption1Total;
        else if (individualPlanOption === "option2") currentTotal = individualOption2Total;
        
        // Ensure a plan option must be selected before adding catastrophe costs
        if (individualPlanOption) {
            if (catastropheLevel2Selected) currentTotal += PREMIUMS_INDIVIDUAL.catastropheLevel2;
            if (catastropheLevel3Selected) currentTotal += PREMIUMS_INDIVIDUAL.catastropheLevel3;
        } else {
            // If no main individual plan option is selected, ensure catastrophe selections don't add to a zero base
             if (!catastropheLevel2Selected && !catastropheLevel3Selected) {
                currentTotal = 0; // Explicitly zero if no options are chosen
            }
        }
        setCalculatedIndividualTotal(currentTotal);

    } else if (selectedPremiumSummaryType === "family") {
        form.setValue("individualPlanOption", undefined);
        form.setValue("catastropheLevel2Selected", false);
        form.setValue("catastropheLevel3Selected", false);
        setCalculatedIndividualTotal(0);
        
        const selectedCatData = monthlyPremiumFamily.find(p => p.category === familyDependentCategory);
        let currentFamTotal = 0;
        if (selectedCatData && familyPlanPackage && familyPlanPackage !== 'none') {
            const opt1 = parseInt(selectedCatData.option1.replace(/Rs |,|\s/g, ''), 10);
            const opt2 = parseInt(selectedCatData.option2.replace(/Rs |,|\s/g, ''), 10);
            if (familyPlanPackage === "option1") currentFamTotal = opt1;
            else if (familyPlanPackage === "option2") currentFamTotal = opt2;
        }
        setCalculatedFamilyTotal(currentFamTotal);
    } else {
        // Reset all if no type is selected or type is undefined
        form.setValue("individualPlanOption", undefined);
        form.setValue("catastropheLevel2Selected", false);
        form.setValue("catastropheLevel3Selected", false);
        form.setValue("familyDependentCategory", undefined);
        form.setValue("familyPlanPackage", "none");
        setCalculatedIndividualTotal(0);
        setCalculatedFamilyTotal(0);
    }
  }, [
    selectedPremiumSummaryType, 
    individualPlanOption, 
    catastropheLevel2Selected, 
    catastropheLevel3Selected, 
    familyDependentCategory, 
    familyPlanPackage,
    form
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
    // Validate that a plan option is chosen if submitting selections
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
                      <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value || undefined}>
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

                {/* Premium Summary Type Select is removed as its value is derived from planSelection */}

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

                    {(individualPlanOption || calculatedIndividualTotal > 0) && (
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
                    
                    {(familyDependentCategory || calculatedFamilyTotal > 0) && (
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

