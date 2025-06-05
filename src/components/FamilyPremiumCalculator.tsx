
'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import React, { useState } from 'react';
import { familyPremiumCalculatorSchema, type FamilyPremiumCalculatorFormValues } from "@/schemas/familyPremiumCalculatorSchema";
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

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
  const [calculatedPremium, setCalculatedPremium] = useState(0);
  const [showFamilySummary, setShowFamilySummary] = useState(false);

  const form = useForm<FamilyPremiumCalculatorFormValues>({
    resolver: zodResolver(familyPremiumCalculatorSchema),
    defaultValues: {
      planPackage: undefined,
    },
  });

  function onSubmit(values: FamilyPremiumCalculatorFormValues) {
    let currentPremium = 0;
    const fixedDependentCategory = "Main Member"; // Family size is now fixed

    if (values.planPackage) {
      const selectedPremiumData = familyPremiumsData.find(p => p.category === fixedDependentCategory);
      if (selectedPremiumData) {
        currentPremium = values.planPackage === 'option1' ? selectedPremiumData.option1 : selectedPremiumData.option2;
      }
    }
    setCalculatedPremium(currentPremium);
    setShowFamilySummary(true);

    console.log({ dependentCategory: fixedDependentCategory, ...values, totalPremium: currentPremium });
  }

  return (
    <Card className="bg-gray-900 border-gray-700 text-white shadow-2xl w-full">
      <CardHeader>
        <CardTitle className="text-3xl font-bold text-center text-primary">Family Scheme Premium Calculator & Table</CardTitle>
        <CardDescription className="text-center text-gray-400 pt-2">
          Select your plan package to estimate the monthly premium for a Main Member. Refer to the table for all family sizes.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid md:grid-cols-2 gap-8 p-6 items-start">
        <div>
          <h3 className="text-2xl font-semibold text-primary mb-4">Monthly Premium Table</h3>
          <Table>
            <TableHeader>
              <TableRow className="border-gray-700">
                <TableHead className="text-gray-300">CATEGORY</TableHead>
                <TableHead className="text-right text-gray-300">Option 1 (Rs)</TableHead>
                <TableHead className="text-right text-gray-300">Option 2 (Rs)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rawMonthlyPremiums.map((item, index) => (
                <TableRow key={index} className="border-gray-700">
                  <TableCell className="text-gray-400">{item.category}</TableCell>
                  <TableCell className="text-right text-gray-400">{item.option1}</TableCell>
                  <TableCell className="text-right text-gray-400">{item.option2}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
           <p className="text-xs text-gray-500 mt-2 text-right">Premiums exclude an annual policy fee of Rs 200.</p>
        </div>

        <div>
          <h3 className="text-2xl font-semibold text-primary mb-4">Calculator for Main Member</h3>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              
              <div className="space-y-2">
                <FormLabel>Family Size</FormLabel>
                <p className="text-gray-300">Main Member</p>
                <FormDescription>
                  This calculator is configured for the "Main Member" family size.
                </FormDescription>
              </div>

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
                            <RadioGroupItem value="option1" id="fam-pkg-opt1" className="border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground" />
                          </FormControl>
                          <FormLabel htmlFor="fam-pkg-opt1" className="font-normal cursor-pointer">
                            Option 1 Package
                          </FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="option2" id="fam-pkg-opt2" className="border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground" />
                          </FormControl>
                          <FormLabel htmlFor="fam-pkg-opt2" className="font-normal cursor-pointer">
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
                Calculate Premium
              </Button>
            </form>
          </Form>

          {showFamilySummary && (
              <div className="mt-8 space-y-6 bg-gray-800 p-6 rounded-lg border border-gray-700">
              <h3 className="text-xl font-semibold text-primary">Premium Summary (Main Member)</h3>
              <div className="space-y-3">
                  <div className="flex justify-between">
                  <span className="text-gray-300">Family Size:</span>
                  <span className="text-gray-200">Main Member</span>
                  </div>
                  <div className="flex justify-between">
                  <span className="text-gray-300">Plan Package:</span>
                  <span className="text-gray-200">{form.getValues("planPackage") ? `Option ${form.getValues("planPackage")?.replace('option', '')}` : "Not selected"}</span>
                  </div>
                  <Separator className="my-4 bg-gray-600" />
                  <div className="flex justify-between text-xl font-bold text-accent">
                  <span>Estimated Total Monthly Premium:</span>
                  <span>Rs {calculatedPremium.toLocaleString()}</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-2">
                  Premium excludes an annual policy fee of Rs 200.
                  </p>
              </div>
              </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
