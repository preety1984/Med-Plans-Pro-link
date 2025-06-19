
'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import React, { useState } from 'react';
import { 
    prisonOfficersPremiumCalculatorSchema, 
    type PrisonOfficersPremiumCalculatorFormValues,
    prisonOfficerMemberCategoryValues,
    prisonOfficerPlanOptionValues,
    prisonOfficerCatastropheCoverValues
} from "@/schemas/prisonOfficersPremiumCalculatorSchema";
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const premiumData = {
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

export default function PrisonOfficersPremiumCalculator() {
  const [calculatedTotal, setCalculatedTotal] = useState<number | null>(null);
  const [showSummary, setShowSummary] = useState(false);

  const form = useForm<PrisonOfficersPremiumCalculatorFormValues>({
    resolver: zodResolver(prisonOfficersPremiumCalculatorSchema),
    defaultValues: {
      memberCategory: undefined,
      planOption: undefined,
      catastropheCoverLevel: "None",
    },
  });

  function onSubmit(values: PrisonOfficersPremiumCalculatorFormValues) {
    const categoryPremiums = premiumData.categories[values.memberCategory];
    const planPremium = categoryPremiums ? categoryPremiums[values.planOption] : 0;
    const catastrophePremium = premiumData.catastrophe[values.catastropheCoverLevel];
    
    const totalPremium = (planPremium || 0) + (catastrophePremium || 0);
    
    setCalculatedTotal(totalPremium);
    setShowSummary(true);
    console.log("Prison Officers Premium Calculation:", { ...values, totalPremium });
  }

  return (
    <Card className="bg-gray-900 border-gray-700 text-white shadow-2xl w-full">
        <CardHeader>
        <CardTitle className="text-3xl font-bold text-center text-primary">Prison Officers Scheme Premium Calculator</CardTitle>
        <CardDescription className="text-center text-gray-400 pt-2">
            Estimate your monthly premium based on your selections.
        </CardDescription>
        </CardHeader>
        <CardContent className="p-6">
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <FormField
                        control={form.control}
                        name="memberCategory"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Member Category</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                <SelectTrigger className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary">
                                    <SelectValue placeholder="Select member category" />
                                </SelectTrigger>
                                </FormControl>
                                <SelectContent className="bg-gray-800 text-white border-gray-700">
                                {prisonOfficerMemberCategoryValues.map((category) => (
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
                        name="planOption"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Plan Option</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                <SelectTrigger className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary">
                                    <SelectValue placeholder="Select plan option" />
                                </SelectTrigger>
                                </FormControl>
                                <SelectContent className="bg-gray-800 text-white border-gray-700">
                                {prisonOfficerPlanOptionValues.map((option) => (
                                    <SelectItem key={option} value={option} className="hover:bg-gray-700 focus:bg-gray-700">
                                    {option}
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
                        name="catastropheCoverLevel"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Catastrophe Cover Level (Optional)</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                <SelectTrigger className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary">
                                    <SelectValue placeholder="Select catastrophe cover level" />
                                </SelectTrigger>
                                </FormControl>
                                <SelectContent className="bg-gray-800 text-white border-gray-700">
                                {prisonOfficerCatastropheCoverValues.map((level) => (
                                    <SelectItem key={level} value={level} className="hover:bg-gray-700 focus:bg-gray-700">
                                    {level}
                                    </SelectItem>
                                ))}
                                </SelectContent>
                            </Select>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    
                    <Button type="submit" className="w-full bg-gradient-to-r from-[hsl(var(--btn-gradient-start))] to-[hsl(var(--btn-gradient-end))] text-primary-foreground hover:from-[hsl(var(--btn-gradient-start-hover))] hover:to-[hsl(var(--btn-gradient-end-hover))] shadow-md hover:shadow-lg rounded-md" size="lg">
                        Calculate Prison Officers Premium
                    </Button>

                    {showSummary && calculatedTotal !== null && (
                        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 mt-6">
                            <h3 className="text-2xl font-semibold text-primary">Premium Estimate</h3>
                            <div className="flex justify-between items-center mt-2">
                                <span className="text-gray-300">Selected Member Category:</span>
                                <span className="font-medium">{form.getValues("memberCategory")}</span>
                            </div>
                            <div className="flex justify-between items-center mt-1">
                                <span className="text-gray-300">Selected Plan Option:</span>
                                <span className="font-medium">{form.getValues("planOption")}</span>
                            </div>
                            <div className="flex justify-between items-center mt-1">
                                <span className="text-gray-300">Selected Catastrophe Cover:</span>
                                <span className="font-medium">{form.getValues("catastropheCoverLevel")}</span>
                            </div>
                            <Separator className="my-3 bg-gray-700" />
                            <div className="flex justify-between text-xl font-bold text-accent">
                                <span>Estimated Monthly Premium:</span>
                                <span>Rs {calculatedTotal.toLocaleString()}</span>
                            </div>
                            <p className="text-xs text-gray-400 mt-1">
                                This estimate excludes the annual policy fee of Rs 200.
                            </p>
                        </div>
                    )}
                </form>
            </Form>
            
        </CardContent>
    </Card>
  );
}
