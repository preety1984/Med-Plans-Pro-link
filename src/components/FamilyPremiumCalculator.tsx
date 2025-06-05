
'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import React, { useState } from 'react';
import { familyPremiumCalculatorSchema, type FamilyPremiumCalculatorFormValues, familyCategoryValues } from "@/schemas/familyPremiumCalculatorSchema";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Separator } from "@/components/ui/separator";

const monthlyPremiumFamilyData = [
  { category: "Main Member", option1: 1875, option2: 2625 },
  { category: "Main Member + 1 Dependent", option1: 2625, option2: 3675 },
  { category: "Main Member + 2 Dependents", option1: 3000, option2: 4200 },
  { category: "Main Member + 3 Dependents", option1: 3750, option2: 5250 },
  { category: "Main Member + 4 Dependents", option1: 4031, option2: 5644 },
  { category: "Main Member + 5 Dependents", option1: 4125, option2: 5775 },
];

const notes = [
    "Benefits are Shared among family members",
    "Premium excludes an annual policy fee of Rs 200.",
    "Terms and conditions are as per policy wordings",
];

export default function FamilyPremiumCalculator() {
  const [calculatedFamilyTotal, setCalculatedFamilyTotal] = useState<number | null>(null);
  const [showSummary, setShowSummary] = useState(false);

  const form = useForm<FamilyPremiumCalculatorFormValues>({
    resolver: zodResolver(familyPremiumCalculatorSchema),
    defaultValues: {
      familyCategory: undefined,
      planPackage: "none",
    },
  });

  function onSubmit(values: FamilyPremiumCalculatorFormValues) {
    const selectedData = monthlyPremiumFamilyData.find(item => item.category === values.familyCategory);
    let premium = 0;
    if (selectedData) {
      if (values.planPackage === "option1") {
        premium = selectedData.option1;
      } else if (values.planPackage === "option2") {
        premium = selectedData.option2;
      }
      // If values.planPackage is "none", premium remains 0 as initialized
    }
    setCalculatedFamilyTotal(premium);
    setShowSummary(true);
    console.log("Family Premium Calculation:", { ...values, totalPremium: premium });
  }

  return (
    <Card className="bg-gray-900 border-gray-700 text-white shadow-2xl w-full">
        <CardHeader>
        <CardTitle className="text-3xl font-bold text-center text-primary">Family Scheme Premium Calculator</CardTitle>
        <CardDescription className="text-center text-gray-400 pt-2">
            Select your family category and plan package to estimate your monthly premium.
        </CardDescription>
        </CardHeader>
        <CardContent className="p-6">
            <div className="grid md:grid-cols-2 gap-8 items-start">
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                        <FormField
                            control={form.control}
                            name="familyCategory"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Family Category</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                    <SelectTrigger className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary">
                                        <SelectValue placeholder="Select family category" />
                                    </SelectTrigger>
                                    </FormControl>
                                    <SelectContent className="bg-gray-800 text-white border-gray-700">
                                    {familyCategoryValues.map((category) => (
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
                                <FormLabel>Plan Package Option</FormLabel>
                                <FormControl>
                                    <RadioGroup
                                    onValueChange={field.onChange}
                                    value={field.value}
                                    className="flex flex-col space-y-1"
                                    >
                                    <FormItem className="flex items-center space-x-3 space-y-0">
                                        <FormControl><RadioGroupItem value="none" id="fam-pkg-none" /></FormControl>
                                        <FormLabel htmlFor="fam-pkg-none" className="font-normal">None</FormLabel>
                                    </FormItem>
                                    <FormItem className="flex items-center space-x-3 space-y-0">
                                        <FormControl><RadioGroupItem value="option1" id="fam-pkg-opt1" /></FormControl>
                                        <FormLabel htmlFor="fam-pkg-opt1" className="font-normal">Option 1</FormLabel>
                                    </FormItem>
                                    <FormItem className="flex items-center space-x-3 space-y-0">
                                        <FormControl><RadioGroupItem value="option2" id="fam-pkg-opt2" /></FormControl>
                                        <FormLabel htmlFor="fam-pkg-opt2" className="font-normal">Option 2</FormLabel>
                                    </FormItem>
                                    </RadioGroup>
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        
                        <Button type="submit" className="w-full bg-gradient-to-r from-[hsl(var(--btn-gradient-start))] to-[hsl(var(--btn-gradient-end))] text-primary-foreground hover:from-[hsl(var(--btn-gradient-start-hover))] hover:to-[hsl(var(--btn-gradient-end-hover))] shadow-md hover:shadow-lg rounded-md" size="lg">
                            Calculate Family Premium
                        </Button>
                    </form>
                </Form>
                
                <div className="space-y-4">
                    {showSummary && calculatedFamilyTotal !== null && (
                        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
                            <h3 className="text-2xl font-semibold text-primary">Premium Estimate</h3>
                            <div className="flex justify-between items-center mt-2">
                                <span className="text-gray-300">Selected Category:</span>
                                <span className="font-medium">{form.getValues("familyCategory")}</span>
                            </div>
                            <div className="flex justify-between items-center mt-1">
                                <span className="text-gray-300">Selected Package:</span>
                                <span className="font-medium">{form.getValues("planPackage") === "none" ? "None" : form.getValues("planPackage") === "option1" ? "Option 1" : "Option 2"}</span>
                            </div>
                            <Separator className="my-3 bg-gray-700" />
                            <div className="flex justify-between text-xl font-bold text-accent">
                                <span>Estimated Monthly Premium:</span>
                                <span>Rs {calculatedFamilyTotal.toLocaleString()}</span>
                            </div>
                            <p className="text-xs text-gray-400 mt-1">
                                This estimate excludes the annual policy fee of Rs 200.
                            </p>
                        </div>
                    )}
                    <div className="mt-6 md:mt-0">
                        <h3 className="text-xl font-semibold text-primary mb-3 pt-4">Monthly Premium Table (Inpatient & Outpatient)</h3>
                        <Table>
                            <TableHeader>
                                <TableRow className="border-gray-700">
                                <TableHead className="text-gray-300">CATEGORY</TableHead>
                                <TableHead className="text-right text-gray-300">Option 1 (Rs)</TableHead>
                                <TableHead className="text-right text-gray-300">Option 2 (Rs)</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {monthlyPremiumFamilyData.map((item) => (
                                <TableRow key={item.category} className="border-gray-700">
                                    <TableCell className="text-gray-400">{item.category}</TableCell>
                                    <TableCell className="text-right text-gray-400">{item.option1.toLocaleString()}</TableCell>
                                    <TableCell className="text-right text-gray-400">{item.option2.toLocaleString()}</TableCell>
                                </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </div>
            </div>
            
            <div className="mt-10 pt-6 border-t border-gray-700">
                <h4 className="text-lg font-semibold text-primary mb-3">Notes</h4>
                <ul className="list-decimal list-inside space-y-2 text-gray-400 text-sm">
                {notes.map((note, index) => (
                    <li key={index}>{note}</li>
                ))}
                </ul>
            </div>
        </CardContent>
    </Card>
  );
}
