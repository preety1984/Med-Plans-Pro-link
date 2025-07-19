
'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import React, { useState, useEffect } from 'react';
import { corporatePremiumCalculatorSchema, type CorporatePremiumCalculatorFormValues } from "@/schemas/corporatePremiumCalculatorSchema";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Calculator, Briefcase, Plus, TrendingUp } from "lucide-react";

const PREMIUMS = {
  inpatient: 513,
  outpatient: {
    "option1": 638,
    "option2": 819,
  },
  catastrophe: {
    "level1": 400,
    "level2": 575,
    "level3": 675,
  }
};

export default function CorporatePremiumCalculator() {
  const [calculatedTotal, setCalculatedTotal] = useState<number | null>(null);
  const [showSummary, setShowSummary] = useState(false);

  const form = useForm<CorporatePremiumCalculatorFormValues>({
    resolver: zodResolver(corporatePremiumCalculatorSchema),
    defaultValues: {
      numberOfEmployees: 1,
      outpatientOption: "option1",
      catastropheOption: "level1",
    },
  });

  const { watch, handleSubmit, control } = form;
  const formValues = watch();

  useEffect(() => {
    // Recalculate whenever form values change, if summary is visible
    if (showSummary) {
      calculatePremium(formValues);
    }
  }, [formValues, showSummary]);

  const calculatePremium = (values: CorporatePremiumCalculatorFormValues) => {
    const numEmployees = values.numberOfEmployees >= 1 ? values.numberOfEmployees : 0;
    
    const inpatientPremium = PREMIUMS.inpatient;
    const outpatientPremium = values.outpatientOption ? PREMIUMS.outpatient[values.outpatientOption] : 0;
    const catastrophePremium = values.catastropheOption ? PREMIUMS.catastrophe[values.catastropheOption] : 0;

    const premiumPerEmployee = inpatientPremium + outpatientPremium + catastrophePremium;
    const totalPremium = premiumPerEmployee * numEmployees;

    setCalculatedTotal(totalPremium);
  };

  function onSubmit(values: CorporatePremiumCalculatorFormValues) {
    calculatePremium(values);
    setShowSummary(true);
  }

  return (
    <Card className="bg-gray-900 border-gray-700 text-white shadow-2xl w-full">
      <CardHeader>
        <CardTitle className="text-3xl font-bold text-center text-primary flex items-center justify-center gap-2">
            <Calculator className="h-8 w-8" />
            Corporate Premium Calculator
        </CardTitle>
        <CardDescription className="text-center text-gray-400 pt-2">
          Calculate the estimated monthly and annual premium for your team.
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6">
        <div className="grid md:grid-cols-2 gap-12">
            <div>
                <Form {...form}>
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                        control={control}
                        name="numberOfEmployees"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel className="flex items-center gap-2"><Briefcase className="h-4 w-4" /> Number of Employees</FormLabel>
                            <FormControl>
                                <Input type="number" {...field} className="bg-gray-800 border-gray-600" />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={control}
                        name="outpatientOption"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Outpatient Cover</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger className="bg-gray-800 border-gray-600"><SelectValue /></SelectTrigger></FormControl>
                            <SelectContent className="bg-gray-800 text-white border-gray-600">
                                <SelectItem value="option1">Option 1 (Rs {PREMIUMS.outpatient.option1})</SelectItem>
                                <SelectItem value="option2">Option 2 (Rs {PREMIUMS.outpatient.option2})</SelectItem>
                            </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={control}
                        name="catastropheOption"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Catastrophic Cover</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger className="bg-gray-800 border-gray-600"><SelectValue /></SelectTrigger></FormControl>
                            <SelectContent className="bg-gray-800 text-white border-gray-600">
                                <SelectItem value="level1">Level 1 (Rs {PREMIUMS.catastrophe.level1})</SelectItem>
                                <SelectItem value="level2">Level 2 (Rs {PREMIUMS.catastrophe.level2})</SelectItem>
                                <SelectItem value="level3">Level 3 (Rs {PREMIUMS.catastrophe.level3})</SelectItem>
                            </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <Button type="submit" className="w-full" size="lg">Calculate Premium</Button>
                    </form>
                </Form>
            </div>
            
            {showSummary && calculatedTotal !== null && (
              <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
                <h3 className="text-2xl font-semibold text-primary mb-4">Calculation Example</h3>
                <div className="space-y-3 text-gray-300">
                  <p className="flex items-center gap-2"><Plus className="h-4 w-4 text-accent" /> Inpatient Premium: <span className="font-mono ml-auto">Rs {PREMIUMS.inpatient}</span></p>
                  <p className="flex items-center gap-2"><Plus className="h-4 w-4 text-accent" /> Outpatient Premium ({form.getValues("outpatientOption")}): <span className="font-mono ml-auto">Rs {PREMIUMS.outpatient[form.getValues("outpatientOption")]}</span></p>
                  <p className="flex items-center gap-2"><Plus className="h-4 w-4 text-accent" /> Catastrophic Premium ({form.getValues("catastropheOption")}): <span className="font-mono ml-auto">Rs {PREMIUMS.catastrophe[form.getValues("catastropheOption")]}</span></p>
                  <Separator className="my-3 bg-gray-600" />
                  <p className="flex justify-between font-bold text-white">Monthly Premium per Employee: <span className="font-mono">Rs {(PREMIUMS.inpatient + PREMIUMS.outpatient[form.getValues("outpatientOption")] + PREMIUMS.catastrophe[form.getValues("catastropheOption")]).toLocaleString()}</span></p>
                  <p className="flex justify-between font-bold text-white">Annual Premium per Employee: <span className="font-mono">Rs {((PREMIUMS.inpatient + PREMIUMS.outpatient[form.getValues("outpatientOption")] + PREMIUMS.catastrophe[form.getValues("catastropheOption")]) * 12).toLocaleString()}</span></p>
                  <Separator className="my-3 bg-gray-600" />
                   <h4 className="font-bold text-lg text-accent pt-2 flex items-center gap-2"><TrendingUp /> Group Calculation</h4>
                   <p className="flex justify-between">Total Monthly Premium ({form.getValues("numberOfEmployees")} employees): <span className="font-mono">Rs {calculatedTotal.toLocaleString()}</span></p>
                   <p className="flex justify-between">Total Annual Premium ({form.getValues("numberOfEmployees")} employees): <span className="font-mono">Rs {(calculatedTotal * 12).toLocaleString()}</span></p>

                </div>
                 <p className="text-xs text-gray-500 mt-4">Note: Optional costs for dependents and the annual policy fee (Rs 200) are not included in this estimate.</p>
              </div>
            )}
        </div>
      </CardContent>
    </Card>
  );
}
