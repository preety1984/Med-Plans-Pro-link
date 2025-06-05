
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
    const fixedDependentCategory = "Main Member"; 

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
        <CardTitle className="text-3xl font-bold text-center text-primary">Family Scheme Premium Calculator</CardTitle>
        <CardDescription className="text-center text-gray-400 pt-2">
          Select a plan package for the 'Main Member' category in the table to calculate your estimated monthly premium.
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div>
              <FormField
                control={form.control}
                name="planPackage"
                render={({ field }) => (
                  <>
                    <RadioGroup
                      onValueChange={field.onChange}
                      value={field.value}
                      className="w-full"
                    >
                      <Table>
                        <TableHeader>
                          <TableRow className="border-gray-700">
                            <TableHead className="text-gray-300 w-1/2">CATEGORY</TableHead>
                            <TableHead className="text-center text-gray-300 w-1/4">Option 1 (Rs)</TableHead>
                            <TableHead className="text-center text-gray-300 w-1/4">Option 2 (Rs)</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {rawMonthlyPremiums.map((item, index) => (
                            <TableRow key={index} className="border-gray-700 hover:bg-gray-800/50">
                              <TableCell className="text-gray-400 align-middle">{item.category}</TableCell>
                              {item.category === "Main Member" ? (
                                <>
                                  <TableCell className="text-center text-gray-400 align-middle">
                                    <FormItem className="flex items-center justify-center space-x-2 py-2">
                                      <FormControl>
                                        <RadioGroupItem value="option1" id={`tbl-mmpkg-opt1-${index}`} className="border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground" />
                                      </FormControl>
                                      <FormLabel htmlFor={`tbl-mmpkg-opt1-${index}`} className="font-normal cursor-pointer">
                                        {item.option1}
                                      </FormLabel>
                                    </FormItem>
                                  </TableCell>
                                  <TableCell className="text-center text-gray-400 align-middle">
                                    <FormItem className="flex items-center justify-center space-x-2 py-2">
                                      <FormControl>
                                        <RadioGroupItem value="option2" id={`tbl-mmpkg-opt2-${index}`} className="border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground" />
                                      </FormControl>
                                      <FormLabel htmlFor={`tbl-mmpkg-opt2-${index}`} className="font-normal cursor-pointer">
                                        {item.option2}
                                      </FormLabel>
                                    </FormItem>
                                  </TableCell>
                                </>
                              ) : (
                                <>
                                  <TableCell className="text-center text-gray-400">{item.option1}</TableCell>
                                  <TableCell className="text-center text-gray-400">{item.option2}</TableCell>
                                </>
                              )}
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </RadioGroup>
                    <FormMessage className="pt-2 text-red-400" /> 
                  </>
                )}
              />
            </div>
            
            <Button type="submit" className="w-full bg-gradient-to-r from-[hsl(var(--btn-gradient-start))] to-[hsl(var(--btn-gradient-end))] text-primary-foreground hover:from-[hsl(var(--btn-gradient-start-hover))] hover:to-[hsl(var(--btn-gradient-end-hover))] shadow-md hover:shadow-lg rounded-md" size="lg">
              Calculate Premium for Main Member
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
                    <span className="text-gray-300">Selected Plan Package:</span>
                    <span className="text-gray-200">{form.getValues("planPackage") ? `Option ${form.getValues("planPackage")?.replace('option', '')}` : "Not selected"}</span>
                    </div>
                    <Separator className="my-4 bg-gray-600" />
                    <div className="flex justify-between text-xl font-bold text-accent">
                    <span>Estimated Total Monthly Premium:</span>
                    <span>Rs {calculatedPremium.toLocaleString()}</span>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">
                    Premium excludes an annual policy fee of Rs 200.
                    </p>
                </div>
            </div>
        )}

        <div className="mt-8 pt-6 border-t border-gray-700">
          <h4 className="text-lg font-semibold text-primary mb-3">Notes</h4>
          <ul className="list-decimal list-inside space-y-2 text-gray-400 text-sm">
            <li>Benefits are Shared among family members</li>
            <li>Premium excludes an annual policy fee of Rs 200.</li>
            <li>Terms and conditions are as per policy wordings</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
