
'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import React, { useEffect, useState } from 'react';
import { familyPremiumCalculatorSchema, type FamilyPremiumCalculatorFormValues, dependentCategories } from "@/schemas/familyPremiumCalculatorSchema";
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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Separator } from "@/components/ui/separator";

// Data from family-benefits page, with "Denendent" typo corrected
const rawMonthlyPremiums = [
  { category: "Main Member", option1: "1,875", option2: "2,625" },
  { category: "Main Member + 1 Dependent", option1: "2,625", option2: "3,675" },
  { category: "Main Member + 2 Dependents", option1: "3,000", option2: "4,200" },
  { category: "Main Member + 3 Dependents", option1: "3,750", option2: "5,250" },
  { category: "Main Member + 4 Dependents", option1: "4,031", option2: "5,644" },
  { category: "Main Member + 5 Dependents", option1: "4,125", option2: "5,775" },
];

const parsePremium = (premiumString: string) => parseFloat(premiumString.replace(/,/g, ''));

const familyPremiumsData = rawMonthlyPremiums.map(item => ({
  category: item.category,
  option1: parsePremium(item.option1),
  option2: parsePremium(item.option2),
}));

export default function FamilyPremiumCalculator() {
  const { toast } = useToast();
  const [calculatedPremium, setCalculatedPremium] = useState(0);

  const form = useForm<FamilyPremiumCalculatorFormValues>({
    resolver: zodResolver(familyPremiumCalculatorSchema),
    defaultValues: {
      // dependentCategory: undefined, // Let Zod handle required error
      // planPackage: undefined, // Let Zod handle required error
    },
  });

  const dependentCategory = form.watch("dependentCategory");
  const planPackage = form.watch("planPackage");

  useEffect(() => {
    if (dependentCategory && planPackage) {
      const selectedPremiumData = familyPremiumsData.find(p => p.category === dependentCategory);
      if (selectedPremiumData) {
        const premium = planPackage === 'option1' ? selectedPremiumData.option1 : selectedPremiumData.option2;
        setCalculatedPremium(premium);
      } else {
        setCalculatedPremium(0);
      }
    } else {
      setCalculatedPremium(0);
    }
  }, [dependentCategory, planPackage]);

  function onSubmit(values: FamilyPremiumCalculatorFormValues) {
    toast({
      title: "Family Premium Calculation Summary",
      description: (
        <pre className="mt-2 w-[340px] rounded-md bg-slate-950 p-4">
          <code className="text-white">{JSON.stringify({ ...values, totalPremium: calculatedPremium }, null, 2)}</code>
        </pre>
      ),
    });
    console.log({ ...values, totalPremium: calculatedPremium });
  }

  return (
    <Card className="bg-gray-900 border-gray-700 text-white shadow-2xl w-full">
      <CardHeader>
        <CardTitle className="text-3xl font-bold text-center text-primary">Family Scheme Premium Calculator</CardTitle>
        <CardDescription className="text-center text-gray-400 pt-2">
          Select your family size and plan package to see an estimated monthly premium.
          This premium includes Inpatient, Outpatient, and compulsory Catastrophe Level 1 cover.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid md:grid-cols-2 gap-8 p-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="dependentCategory"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Family Size</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value || undefined}>
                    <FormControl>
                      <SelectTrigger className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary">
                        <SelectValue placeholder="Select family size" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="bg-gray-800 text-white border-gray-700">
                      {dependentCategories.map((category) => (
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
              name="planPackage"
              render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormLabel>Plan Package</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      value={field.value}
                      className="flex flex-col space-y-1"
                    >
                      <FormItem className="flex items-center space-x-3 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="option1" id="fam-pkg-opt1" />
                        </FormControl>
                        <FormLabel htmlFor="fam-pkg-opt1" className="font-normal">
                          Option 1 Package
                        </FormLabel>
                      </FormItem>
                      <FormItem className="flex items-center space-x-3 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="option2" id="fam-pkg-opt2" />
                        </FormControl>
                        <FormLabel htmlFor="fam-pkg-opt2" className="font-normal">
                          Option 2 Package
                        </FormLabel>
                      </FormItem>
                    </RadioGroup>
                  </FormControl>
                  <FormDescription>
                    Refer to the Table of Benefits for details on what each package option includes.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <Button type="submit" className="w-full bg-gradient-to-r from-[hsl(var(--btn-gradient-start))] to-[hsl(var(--btn-gradient-end))] text-primary-foreground hover:from-[hsl(var(--btn-gradient-start-hover))] hover:to-[hsl(var(--btn-gradient-end-hover))] shadow-md hover:shadow-lg rounded-md" size="lg">
              Calculate Family Premium
            </Button>
          </form>
        </Form>

        <div className="space-y-6 bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h3 className="text-2xl font-semibold text-primary">Premium Summary</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span>Family Size:</span>
              <span>{form.getValues("dependentCategory") || "Not selected"}</span>
            </div>
            <div className="flex justify-between">
              <span>Plan Package:</span>
              <span>{form.getValues("planPackage") ? `Option ${form.getValues("planPackage")?.replace('option', '')}` : "Not selected"}</span>
            </div>
            <Separator className="my-4 bg-gray-600" />
            <div className="flex justify-between text-xl font-bold text-accent">
              <span>Estimated Total Monthly Premium:</span>
              <span>Rs {calculatedPremium.toLocaleString()}</span>
            </div>
            <p className="text-xs text-gray-400 mt-2">
              This premium includes Inpatient, Outpatient, and compulsory Catastrophe Level 1 cover as per the selected package. Premium excludes an annual policy fee of Rs 200.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
