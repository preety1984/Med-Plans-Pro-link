
'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import React, { useState } from 'react';
import { premiumCalculatorSchema, type PremiumCalculatorFormValues } from "@/schemas/premiumCalculatorSchema";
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
import { useToast } from "@/hooks/use-toast";
import { Separator } from "@/components/ui/separator";

const PREMIUMS = {
  inpatient: 513,
  outpatientOption1: 638,
  outpatientOption2: 819,
  catastropheLevel1: 400,
  catastropheLevel2: 575,
  catastropheLevel3: 675,
};

export default function PremiumCalculator() {
  const { toast } = useToast();
  const [calculatedCosts, setCalculatedCosts] = useState({
    inpatient: 0,
    outpatient: 0,
    catastropheLevel1: 0,
    catastropheLevel2: 0,
    catastropheLevel3: 0,
    total: 0,
  });
  const [showSummary, setShowSummary] = useState(false);

  const form = useForm<PremiumCalculatorFormValues>({
    resolver: zodResolver(premiumCalculatorSchema),
    defaultValues: {
      numberOfPersons: 1,
      outpatientOption: "none",
      catastropheLevel2: false,
      catastropheLevel3: false,
    },
  });

  function onSubmit(values: PremiumCalculatorFormValues) {
    if (values.numberOfPersons < 1 || isNaN(values.numberOfPersons)) {
        setCalculatedCosts({ inpatient: 0, outpatient: 0, catastropheLevel1: 0, catastropheLevel2: 0, catastropheLevel3: 0, total: 0 });
        setShowSummary(true); // Still show summary, but it will reflect zero costs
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

    setShowSummary(true);

    toast({
      title: "Premium Calculation Summary",
      description: (
        <pre className="mt-2 w-[340px] rounded-md bg-slate-950 p-4">
          <code className="text-white">{JSON.stringify({ ...values, totalPremium: totalCost }, null, 2)}</code>
        </pre>
      ),
    });
    console.log({ ...values, totalPremium: totalCost });
  }

  return (
    <Card className="bg-gray-900 border-gray-700 text-white shadow-2xl w-full">
        <CardHeader>
        <CardTitle className="text-3xl font-bold text-center text-primary">Health Insurance Premium Calculator</CardTitle>
        <CardDescription className="text-center text-gray-400 pt-2">
            Select your coverage options to see an estimated monthly premium.
        </CardDescription>
        </CardHeader>
        <CardContent className="grid md:grid-cols-2 gap-8 p-6">
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
                control={form.control}
                name="numberOfPersons"
                render={({ field }) => (
                <FormItem>
                    <FormLabel>Number of Persons</FormLabel>
                    <FormControl>
                    <Input 
                        type="number" 
                        placeholder="Enter number of persons" 
                        {...field} 
                        onChange={e => field.onChange(parseInt(e.target.value, 10) || 0)}
                        className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" 
                    />
                    </FormControl>
                    <FormDescription>
                    Inpatient Cover (Rs {PREMIUMS.inpatient}/person) and Catastrophe Cover Level 1 (Rs {PREMIUMS.catastropheLevel1}/person) are compulsory.
                    </FormDescription>
                    <FormMessage />
                </FormItem>
                )}
            />

            <FormField
                control={form.control}
                name="outpatientOption"
                render={({ field }) => (
                <FormItem className="space-y-3">
                    <FormLabel>Outpatient Cover (Optional)</FormLabel>
                    <FormControl>
                    <RadioGroup
                        onValueChange={field.onChange}
                        value={field.value} 
                        className="flex flex-col space-y-1"
                    >
                        <FormItem className="flex items-center space-x-3 space-y-0">
                        <FormControl>
                            <RadioGroupItem value="none" id="outpatient-none-calc" />
                        </FormControl>
                        <FormLabel htmlFor="outpatient-none-calc" className="font-normal">
                            None
                        </FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0">
                        <FormControl>
                            <RadioGroupItem value="option1" id="outpatient-op1-calc"/>
                        </FormControl>
                        <FormLabel htmlFor="outpatient-op1-calc" className="font-normal">
                            Option 1 (Rs {PREMIUMS.outpatientOption1}/person)
                        </FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-3 space-y-0">
                        <FormControl>
                            <RadioGroupItem value="option2" id="outpatient-op2-calc" />
                        </FormControl>
                        <FormLabel htmlFor="outpatient-op2-calc" className="font-normal">
                            Option 2 (Rs {PREMIUMS.outpatientOption2}/person)
                        </FormLabel>
                        </FormItem>
                    </RadioGroup>
                    </FormControl>
                    <FormMessage />
                </FormItem>
                )}
            />

            <FormItem>
                <FormLabel>Catastrophe Cover (Optional Add-ons)</FormLabel>
                <FormDescription>Level 1 is compulsory. Levels 2 and 3 are optional additions.</FormDescription>
                <div className="space-y-2 pt-2">
                <FormField
                    control={form.control}
                    name="catastropheLevel2"
                    render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                        <FormControl>
                        <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            id="cat-level2-calc"
                        />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                        <FormLabel htmlFor="cat-level2-calc" className="font-normal">
                            Level 2 (Additional Rs {PREMIUMS.catastropheLevel2}/person)
                        </FormLabel>
                        </div>
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="catastropheLevel3"
                    render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                        <FormControl>
                        <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            id="cat-level3-calc"
                        />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                        <FormLabel htmlFor="cat-level3-calc" className="font-normal">
                            Level 3 (Additional Rs {PREMIUMS.catastropheLevel3}/person)
                        </FormLabel>
                        </div>
                    </FormItem>
                    )}
                />
                </div>
            </FormItem>
            
            <Button type="submit" className="w-full bg-gradient-to-r from-[hsl(var(--btn-gradient-start))] to-[hsl(var(--btn-gradient-end))] text-primary-foreground hover:from-[hsl(var(--btn-gradient-start-hover))] hover:to-[hsl(var(--btn-gradient-end-hover))] shadow-md hover:shadow-lg rounded-md" size="lg">
                Calculate Premium
            </Button>
            </form>
        </Form>

        {showSummary && (
            <div className="space-y-6 bg-gray-800 p-6 rounded-lg border border-gray-700">
                <h3 className="text-2xl font-semibold text-primary">Premium Summary</h3>
                <div className="space-y-3">
                <div className="flex justify-between">
                    <span>Number of Persons:</span>
                    <span>{form.getValues("numberOfPersons") >= 1 ? form.getValues("numberOfPersons") : 0}</span>
                </div>
                <Separator className="bg-gray-700" />
                <p className="font-medium text-gray-300">Compulsory Covers:</p>
                <div className="flex justify-between text-sm">
                    <span>Inpatient Cover:</span>
                    <span>Rs {calculatedCosts.inpatient.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                    <span>Catastrophe Cover Level 1:</span>
                    <span>Rs {calculatedCosts.catastropheLevel1.toLocaleString()}</span>
                </div>
                <Separator className="bg-gray-700" />
                <p className="font-medium text-gray-300">Optional Covers:</p>
                    {form.getValues("outpatientOption") !== "none" && (
                        <div className="flex justify-between text-sm">
                            <span>Outpatient Cover ({form.getValues("outpatientOption")?.replace('option', 'Option ')}):</span>
                            <span>Rs {calculatedCosts.outpatient.toLocaleString()}</span>
                        </div>
                    )}
                    {form.getValues("catastropheLevel2") && (
                        <div className="flex justify-between text-sm">
                        <span>Catastrophe Cover Level 2:</span>
                        <span>Rs {calculatedCosts.catastropheLevel2.toLocaleString()}</span>
                        </div>
                    )}
                    {form.getValues("catastropheLevel3") && (
                        <div className="flex justify-between text-sm">
                        <span>Catastrophe Cover Level 3:</span>
                        <span>Rs {calculatedCosts.catastropheLevel3.toLocaleString()}</span>
                        </div>
                    )}
                    {(form.getValues("outpatientOption") === "none" && !form.getValues("catastropheLevel2") && !form.getValues("catastropheLevel3")) && (
                         <p className="text-sm text-gray-500">No optional covers selected.</p>
                    )}
                <Separator className="my-4 bg-gray-600" />
                <div className="flex justify-between text-xl font-bold text-accent">
                    <span>Estimated Total Monthly Premium:</span>
                    <span>Rs {calculatedCosts.total.toLocaleString()}</span>
                </div>
                </div>
            </div>
        )}
        </CardContent>
    </Card>
  );
}
