
'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import React, { useState } from 'react';
import { educatorsPremiumCalculatorSchema, type EducatorsPremiumCalculatorFormValues, educatorCategoryValues } from "@/schemas/educatorsPremiumCalculatorSchema";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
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
import { Separator } from "@/components/ui/separator";

const monthlyPremiumEducatorsData = [
  { category: "Educator Only", option1: 1750, option2: 2500 },
  { category: "Educator + 1 Dependent", option1: 2500, option2: 3500 },
  { category: "Educator + 2 Dependents", option1: 2800, option2: 4000 },
  { category: "Educator + 3 Dependents", option1: 3500, option2: 5000 },
  { category: "Educator + 4 Dependents", option1: 3800, option2: 5400 },
  { category: "Educator + 5 Dependents", option1: 3900, option2: 5550 },
];

const notes = [
    "Benefits are Shared among scheme members as applicable.",
    "Premium excludes an annual policy fee of Rs 200.",
    "Terms and conditions are as per policy wordings.",
    "Dependent coverage is subject to policy terms for educators."
];

export default function EducatorsPremiumCalculator() {
  const [calculatedEducatorTotal, setCalculatedEducatorTotal] = useState<number | null>(null);
  const [showSummary, setShowSummary] = useState(false);

  const form = useForm<EducatorsPremiumCalculatorFormValues>({
    resolver: zodResolver(educatorsPremiumCalculatorSchema),
    defaultValues: {
      educatorCategory: undefined,
      planPackage: "none",
    },
  });

  function onSubmit(values: EducatorsPremiumCalculatorFormValues) {
    const selectedData = monthlyPremiumEducatorsData.find(item => item.category === values.educatorCategory);
    let premium = 0;
    if (selectedData) {
      if (values.planPackage === "option1") {
        premium = selectedData.option1;
      } else if (values.planPackage === "option2") {
        premium = selectedData.option2;
      }
    }
    setCalculatedEducatorTotal(premium);
    setShowSummary(true);
    console.log("Educators Premium Calculation:", { ...values, totalPremium: premium });
  }

  return (
    <Card className="bg-gray-900 border-gray-700 text-white shadow-2xl w-full">
        <CardHeader>
        <CardTitle className="text-3xl font-bold text-center text-primary">Educators Scheme Premium Calculator</CardTitle>
        <CardDescription className="text-center text-gray-400 pt-2">
            Select your category and plan package to estimate your monthly premium.
        </CardDescription>
        </CardHeader>
        <CardContent className="p-6">
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <FormField
                        control={form.control}
                        name="educatorCategory"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Educator/Dependent Category</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                <SelectTrigger className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary">
                                    <SelectValue placeholder="Select category" />
                                </SelectTrigger>
                                </FormControl>
                                <SelectContent className="bg-gray-800 text-white border-gray-700">
                                {educatorCategoryValues.map((category) => (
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
                                    <FormControl><RadioGroupItem value="none" id="edu-pkg-none" /></FormControl>
                                    <FormLabel htmlFor="edu-pkg-none" className="font-normal">None</FormLabel>
                                </FormItem>
                                <FormItem className="flex items-center space-x-3 space-y-0">
                                    <FormControl><RadioGroupItem value="option1" id="edu-pkg-opt1" /></FormControl>
                                    <FormLabel htmlFor="edu-pkg-opt1" className="font-normal">Option 1</FormLabel>
                                </FormItem>
                                <FormItem className="flex items-center space-x-3 space-y-0">
                                    <FormControl><RadioGroupItem value="option2" id="edu-pkg-opt2" /></FormControl>
                                    <FormLabel htmlFor="edu-pkg-opt2" className="font-normal">Option 2</FormLabel>
                                </FormItem>
                                </RadioGroup>
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    
                    <Button type="submit" className="w-full bg-gradient-to-r from-[hsl(var(--btn-gradient-start))] to-[hsl(var(--btn-gradient-end))] text-primary-foreground hover:from-[hsl(var(--btn-gradient-start-hover))] hover:to-[hsl(var(--btn-gradient-end-hover))] shadow-md hover:shadow-lg rounded-md" size="lg">
                        Calculate Educators Premium
                    </Button>

                    {showSummary && calculatedEducatorTotal !== null && (
                        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 mt-6">
                            <h3 className="text-2xl font-semibold text-primary">Premium Estimate</h3>
                            <div className="flex justify-between items-center mt-2">
                                <span className="text-gray-300">Selected Category:</span>
                                <span className="font-medium">{form.getValues("educatorCategory")}</span>
                            </div>
                            <div className="flex justify-between items-center mt-1">
                                <span className="text-gray-300">Selected Package:</span>
                                <span className="font-medium">{form.getValues("planPackage") === "none" ? "None" : form.getValues("planPackage") === "option1" ? "Option 1" : "Option 2"}</span>
                            </div>
                            <Separator className="my-3 bg-gray-700" />
                            <div className="flex justify-between text-xl font-bold text-accent">
                                <span>Estimated Monthly Premium:</span>
                                <span>Rs {calculatedEducatorTotal.toLocaleString()}</span>
                            </div>
                            <p className="text-xs text-gray-400 mt-1">
                                This estimate excludes the annual policy fee of Rs 200.
                            </p>
                        </div>
                    )}
                </form>
            </Form>
            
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
