
'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import React, { useState, useEffect } from 'react';
import { firefighterIndividualPremiumCalculatorSchema, type FirefighterIndividualPremiumCalculatorFormValues } from "@/schemas/firefighterIndividualPremiumCalculatorSchema";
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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const PREMIUMS = {
  inpatient: 513,
  outpatientOption1: 638,
  outpatientOption2: 819,
  catastropheLevel1: 400,
  catastropheLevel2: 575,
  catastropheLevel3: 675,
};

export default function FirefighterIndividualPremiumCalculator() {
  const [calculatedCosts, setCalculatedCosts] = useState({
    inpatient: 0,
    outpatient: 0,
    catastropheLevel1: 0,
    catastropheLevel2: 0,
    catastropheLevel3: 0,
    total: 0,
  });
  const [showSummary, setShowSummary] = useState(false);

  const form = useForm<FirefighterIndividualPremiumCalculatorFormValues>({
    resolver: zodResolver(firefighterIndividualPremiumCalculatorSchema),
    defaultValues: {
      numberOfPersons: 1,
      outpatientOption: "none",
      catastropheLevel2: false,
      catastropheLevel3: false,
    },
  });

  const { watch, handleSubmit, control } = form;
  const formValues = watch();

  useEffect(() => {
    if (showSummary) { // Recalculate if summary is already shown and values change
      calculatePremium(formValues);
    }
  }, [formValues, showSummary]);

  function calculatePremium(values: FirefighterIndividualPremiumCalculatorFormValues) {
    if (values.numberOfPersons < 1 || isNaN(values.numberOfPersons)) {
        setCalculatedCosts({ inpatient: 0, outpatient: 0, catastropheLevel1: 0, catastropheLevel2: 0, catastropheLevel3: 0, total: 0 });
        return;
    }
    const numPersons = Number(values.numberOfPersons);

    const inpatientCost = numPersons * PREMIUMS.inpatient;
    const catastropheLevel1Cost = numPersons * PREMIUMS.catastropheLevel1;

    let outpatientCost = 0;
    if (values.outpatientOption === "option1") {
      outpatientCost = numPersons * PREMIUMS.outpatientOption1;
    } else if (values.outpatientOption === "option2") {
      outpatientCost = numPersons * PREMIUMS.outpatientOption2;
    }

    const catastropheLevel2Cost = values.catastropheLevel2 ? numPersons * PREMIUMS.catastropheLevel2 : 0;
    const catastropheLevel3Cost = values.catastropheLevel3 ? numPersons * PREMIUMS.catastropheLevel3 : 0;

    const totalCost = inpatientCost + outpatientCost + catastropheLevel1Cost + catastropheLevel2Cost + catastropheLevel3Cost;

    setCalculatedCosts({
      inpatient: inpatientCost,
      outpatient: outpatientCost,
      catastropheLevel1: catastropheLevel1Cost,
      catastropheLevel2: catastropheLevel2Cost,
      catastropheLevel3: catastropheLevel3Cost,
      total: totalCost,
    });
  }

  function onSubmit(values: FirefighterIndividualPremiumCalculatorFormValues) {
    calculatePremium(values);
    setShowSummary(true);
    console.log("Firefighter Individual Premium Calculation:", { ...values, totalPremium: calculatedCosts.total });
  }

  return (
    <Card className="bg-gray-800 border-gray-700 text-white shadow-xl w-full mt-8">
        <CardHeader>
            <CardTitle className="text-2xl font-bold text-center text-accent">Individual Premium Calculator</CardTitle>
            <CardDescription className="text-center text-gray-400 pt-1">
                Estimate your monthly premium.
            </CardDescription>
        </CardHeader>
        <CardContent className="p-6">
            <Form {...form}>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                        control={control}
                        name="numberOfPersons"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Number of Persons</FormLabel>
                            <FormControl>
                            <Input 
                                type="number" 
                                placeholder="Enter number of persons" 
                                {...field} 
                                className="bg-gray-700 border-gray-600 placeholder-gray-500 focus:ring-accent" 
                            />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />

                    <FormField
                        control={control}
                        name="outpatientOption"
                        render={({ field }) => (
                        <FormItem className="space-y-2">
                            <FormLabel>Outpatient Cover (Optional)</FormLabel>
                            <FormControl>
                            <RadioGroup
                                onValueChange={field.onChange}
                                value={field.value} 
                                className="flex flex-col space-y-1"
                            >
                                <FormItem className="flex items-center space-x-3">
                                <FormControl><RadioGroupItem value="none" id="ff-ind-out-none" className="border-accent data-[state=checked]:bg-accent data-[state=checked]:text-primary-foreground" /></FormControl>
                                <FormLabel htmlFor="ff-ind-out-none" className="font-normal cursor-pointer">None</FormLabel>
                                </FormItem>
                                <FormItem className="flex items-center space-x-3">
                                <FormControl><RadioGroupItem value="option1" id="ff-ind-out-opt1" className="border-accent data-[state=checked]:bg-accent data-[state=checked]:text-primary-foreground"/></FormControl>
                                <FormLabel htmlFor="ff-ind-out-opt1" className="font-normal cursor-pointer">Option 1 (Rs {PREMIUMS.outpatientOption1}/person)</FormLabel>
                                </FormItem>
                                <FormItem className="flex items-center space-x-3">
                                <FormControl><RadioGroupItem value="option2" id="ff-ind-out-opt2" className="border-accent data-[state=checked]:bg-accent data-[state=checked]:text-primary-foreground"/></FormControl>
                                <FormLabel htmlFor="ff-ind-out-opt2" className="font-normal cursor-pointer">Option 2 (Rs {PREMIUMS.outpatientOption2}/person)</FormLabel>
                                </FormItem>
                            </RadioGroup>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />

                    <FormItem>
                        <FormLabel>Catastrophe Cover (Optional Add-ons)</FormLabel>
                        <FormDescription className="text-gray-500">Level 1 is compulsory and included.</FormDescription>
                        <div className="space-y-2 pt-2">
                        <FormField
                            control={control}
                            name="catastropheLevel2"
                            render={({ field }) => (
                            <FormItem className="flex flex-row items-center space-x-3">
                                <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} id="ff-ind-cat-level2" className="border-accent data-[state=checked]:bg-accent data-[state=checked]:text-primary-foreground" /></FormControl>
                                <FormLabel htmlFor="ff-ind-cat-level2" className="font-normal cursor-pointer">Add Level 2 (Additional Rs {PREMIUMS.catastropheLevel2}/person)</FormLabel>
                            </FormItem>
                            )}
                        />
                        <FormField
                            control={control}
                            name="catastropheLevel3"
                            render={({ field }) => (
                            <FormItem className="flex flex-row items-center space-x-3">
                                <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} id="ff-ind-cat-level3" className="border-accent data-[state=checked]:bg-accent data-[state=checked]:text-primary-foreground" /></FormControl>
                                <FormLabel htmlFor="ff-ind-cat-level3" className="font-normal cursor-pointer">Add Level 3 (Additional Rs {PREMIUMS.catastropheLevel3}/person)</FormLabel>
                            </FormItem>
                            )}
                        />
                        </div>
                    </FormItem>
                    
                    <Button type="submit" className="w-full bg-gradient-to-r from-[hsl(var(--btn-gradient-start))] to-[hsl(var(--btn-gradient-end))] text-primary-foreground hover:from-[hsl(var(--btn-gradient-start-hover))] hover:to-[hsl(var(--btn-gradient-end-hover))] shadow-md hover:shadow-lg rounded-md" size="lg">
                        Calculate Individual Premium
                    </Button>
                </form>
            </Form>

            {showSummary && (
                <div className="mt-8 pt-6 border-t border-gray-700">
                    <h3 className="text-xl font-semibold text-accent mb-4">Premium Estimate Summary</h3>
                    <div className="space-y-2 text-sm text-gray-300">
                        <div className="flex justify-between"><span>Number of Persons:</span> <span>{form.getValues("numberOfPersons") >= 1 ? form.getValues("numberOfPersons") : 0}</span></div>
                        <Separator className="bg-gray-600 my-1"/>
                        <p className="font-medium text-gray-200">Compulsory Covers:</p>
                        <div className="flex justify-between"><span>Inpatient Cover:</span> <span>Rs {calculatedCosts.inpatient.toLocaleString()}</span></div>
                        <div className="flex justify-between"><span>Catastrophe Cover Level 1:</span> <span>Rs {calculatedCosts.catastropheLevel1.toLocaleString()}</span></div>
                        <Separator className="bg-gray-600 my-1"/>
                        <p className="font-medium text-gray-200">Optional Covers:</p>
                        {form.getValues("outpatientOption") !== "none" && (
                            <div className="flex justify-between"><span>Outpatient ({form.getValues("outpatientOption")?.replace('option', 'Opt ')}):</span> <span>Rs {calculatedCosts.outpatient.toLocaleString()}</span></div>
                        )}
                        {form.getValues("catastropheLevel2") && (
                            <div className="flex justify-between"><span>Catastrophe Cover Level 2:</span> <span>Rs {calculatedCosts.catastropheLevel2.toLocaleString()}</span></div>
                        )}
                        {form.getValues("catastropheLevel3") && (
                            <div className="flex justify-between"><span>Catastrophe Cover Level 3:</span> <span>Rs {calculatedCosts.catastropheLevel3.toLocaleString()}</span></div>
                        )}
                        {(form.getValues("outpatientOption") === "none" && !form.getValues("catastropheLevel2") && !form.getValues("catastropheLevel3")) && (
                             <p className="text-gray-500">No optional covers selected.</p>
                        )}
                        <Separator className="my-2 bg-gray-500" />
                        <div className="flex justify-between text-lg font-bold text-primary">
                            <span>Estimated Total Monthly Premium:</span>
                            <span>Rs {calculatedCosts.total.toLocaleString()}</span>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">Excludes annual policy fee of Rs 200.</p>
                    </div>
                </div>
            )}
        </CardContent>
    </Card>
  );
}
