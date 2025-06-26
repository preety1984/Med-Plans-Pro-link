
'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import React, { useState } from 'react';
import { 
    prisonOfficersPremiumCalculatorSchema, 
    type PrisonOfficersPremiumCalculatorFormValues,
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
import { Input } from "@/components/ui/input";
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

const memberCategoryFields = [
    { name: "mainMemberCount", label: "Main Members (up to 65)" },
    { name: "adultDependantCount", label: "Adult Dependants (Spouse)" },
    { name: "childDependantCount", label: "Child Dependants (below 18)" },
    { name: "seniorMemberCount", label: "Senior Members (above 65)" },
] as const;

export default function PrisonOfficersPremiumCalculator() {
  const [calculatedTotal, setCalculatedTotal] = useState<number | null>(null);
  const [showSummary, setShowSummary] = useState(false);

  const form = useForm<PrisonOfficersPremiumCalculatorFormValues>({
    resolver: zodResolver(prisonOfficersPremiumCalculatorSchema),
    defaultValues: {
      mainMemberCount: 0,
      adultDependantCount: 0,
      childDependantCount: 0,
      seniorMemberCount: 0,
      planOption: undefined,
      catastropheCoverLevel: "None",
    },
  });

  function onSubmit(values: PrisonOfficersPremiumCalculatorFormValues) {
    let totalPlanPremium = 0;
    
    if (values.planOption) {
      const counts = [
        { count: values.mainMemberCount ?? 0, category: "Main Member (up to age 65)" as keyof typeof premiumData.categories },
        { count: values.adultDependantCount ?? 0, category: "Adult Dependant (Spouse)" as keyof typeof premiumData.categories },
        { count: values.childDependantCount ?? 0, category: "Child Dependant (below 18)" as keyof typeof premiumData.categories },
        { count: values.seniorMemberCount ?? 0, category: "Members above 65 years old" as keyof typeof premiumData.categories },
      ];

      counts.forEach(item => {
        if (item.count > 0) {
            const categoryPremiums = premiumData.categories[item.category];
            totalPlanPremium += item.count * (categoryPremiums[values.planOption!] || 0);
        }
      });
    }

    const catastrophePremium = premiumData.catastrophe[values.catastropheCoverLevel];
    const totalPremium = totalPlanPremium + catastrophePremium;
    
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
                    <div className="space-y-4">
                        <FormLabel>Member Counts</FormLabel>
                        {memberCategoryFields.map(memberField => (
                            <FormField
                                key={memberField.name}
                                control={form.control}
                                name={memberField.name}
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="font-normal text-gray-300">{memberField.label}</FormLabel>
                                        <FormControl>
                                            <Input 
                                                type="number" 
                                                placeholder="0" 
                                                {...field}
                                                onChange={e => field.onChange(parseInt(e.target.value, 10) || 0)}
                                                className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" 
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        ))}
                    </div>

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
