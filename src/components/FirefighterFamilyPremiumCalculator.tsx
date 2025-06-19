
'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import React, { useState, useEffect } from 'react';
import { firefighterFamilyPremiumCalculatorSchema, type FirefighterFamilyPremiumCalculatorFormValues, firefighterFamilyCategoryValues } from "@/schemas/firefighterFamilyPremiumCalculatorSchema";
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

const familyPremiumsData: Record<typeof firefighterFamilyCategoryValues[number], { option1: number; option2: number }> = {
  "Family Only": { option1: 1750, option2: 2500 },
  "Family + 1 Dependent": { option1: 2500, option2: 3500 },
  "Family + 2 Dependents": { option1: 2800, option2: 4000 },
  "Family + 3 Dependents": { option1: 3500, option2: 5000 },
  "Family + 4 Dependents": { option1: 3800, option2: 5400 },
  "Family + 5 Dependents": { option1: 3900, option2: 5550 },
};

export default function FirefighterFamilyPremiumCalculator() {
  const [calculatedFamilyTotal, setCalculatedFamilyTotal] = useState<number | null>(null);
  const [showSummary, setShowSummary] = useState(false);

  const form = useForm<FirefighterFamilyPremiumCalculatorFormValues>({
    resolver: zodResolver(firefighterFamilyPremiumCalculatorSchema),
    defaultValues: {
      familyCategory: undefined,
      planPackage: undefined,
    },
  });

  const { watch, handleSubmit, control } = form;
  const formValues = watch();

  useEffect(() => {
    if (showSummary) { // Recalculate if summary is already shown and values change
        calculatePremium(formValues);
    }
  }, [formValues, showSummary]);
  
  function calculatePremium(values: FirefighterFamilyPremiumCalculatorFormValues) {
    if (!values.familyCategory || !values.planPackage) {
        setCalculatedFamilyTotal(0);
        return;
    }
    const categoryPremiums = familyPremiumsData[values.familyCategory];
    const premium = categoryPremiums ? categoryPremiums[values.planPackage] : 0;
    setCalculatedFamilyTotal(premium);
  }

  function onSubmit(values: FirefighterFamilyPremiumCalculatorFormValues) {
    calculatePremium(values);
    setShowSummary(true);
    console.log("Firefighter Family Premium Calculation:", { ...values, totalPremium: calculatedFamilyTotal });
  }

  return (
    <Card className="bg-gray-800 border-gray-700 text-white shadow-xl w-full mt-8">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-center text-accent">Family Premium Calculator</CardTitle>
        <CardDescription className="text-center text-gray-400 pt-1">
          Estimate your monthly premium.
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6">
        <Form {...form}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={control}
              name="familyCategory"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Family Category</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="bg-gray-700 border-gray-600 placeholder-gray-500 focus:ring-accent">
                        <SelectValue placeholder="Select family category" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="bg-gray-800 text-white border-gray-700">
                      {firefighterFamilyCategoryValues.map((category) => (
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
              control={control}
              name="planPackage"
              render={({ field }) => (
                <FormItem className="space-y-2">
                  <FormLabel>Plan Package Option</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      value={field.value}
                      className="flex flex-col space-y-1"
                    >
                      <FormItem className="flex items-center space-x-3">
                        <FormControl><RadioGroupItem value="option1" id="ff-fam-pkg-opt1" className="border-accent data-[state=checked]:bg-accent data-[state=checked]:text-primary-foreground" /></FormControl>
                        <FormLabel htmlFor="ff-fam-pkg-opt1" className="font-normal cursor-pointer">Option 1</FormLabel>
                      </FormItem>
                      <FormItem className="flex items-center space-x-3">
                        <FormControl><RadioGroupItem value="option2" id="ff-fam-pkg-opt2" className="border-accent data-[state=checked]:bg-accent data-[state=checked]:text-primary-foreground" /></FormControl>
                        <FormLabel htmlFor="ff-fam-pkg-opt2" className="font-normal cursor-pointer">Option 2</FormLabel>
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

        {showSummary && calculatedFamilyTotal !== null && (
          <div className="mt-8 pt-6 border-t border-gray-700">
            <h3 className="text-xl font-semibold text-accent mb-4">Premium Estimate Summary</h3>
            <div className="space-y-2 text-sm text-gray-300">
              <div className="flex justify-between"><span>Selected Category:</span> <span className="font-medium">{form.getValues("familyCategory")}</span></div>
              <div className="flex justify-between"><span>Selected Package:</span> <span className="font-medium">{form.getValues("planPackage") === "option1" ? "Option 1" : "Option 2"}</span></div>
              <Separator className="my-2 bg-gray-500" />
              <div className="flex justify-between text-lg font-bold text-primary">
                <span>Estimated Monthly Premium:</span>
                <span>Rs {calculatedFamilyTotal.toLocaleString()}</span>
              </div>
              <p className="text-xs text-gray-500 mt-1">Excludes annual policy fee of Rs 200.</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
