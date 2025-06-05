
'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import React, { useState } from 'react';
import { useRouter } from "next/navigation";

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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { renewalFormSchema, type RenewalFormValues } from "@/schemas/renewalFormSchema";
import { plans } from '@/lib/plansData';
import { ArrowLeft } from "lucide-react";

// Premium data
const PREMIUMS_INDIVIDUAL = {
  inpatient: 513,
  outpatientOption1: 638,
  outpatientOption2: 819,
  catastropheLevel1: 400,
  catastropheLevel2: 575, // Added
  catastropheLevel3: 675, // Added
};

const individualOption1Total = PREMIUMS_INDIVIDUAL.inpatient + PREMIUMS_INDIVIDUAL.outpatientOption1 + PREMIUMS_INDIVIDUAL.catastropheLevel1;
const individualOption2Total = PREMIUMS_INDIVIDUAL.inpatient + PREMIUMS_INDIVIDUAL.outpatientOption2 + PREMIUMS_INDIVIDUAL.catastropheLevel1;

const individualPremiumsTableData = [
  { category: "Per Person (Incl. Inpatient, Outpatient, Cat. Lvl 1)", option1: `Rs ${individualOption1Total.toLocaleString()}`, option2: `Rs ${individualOption2Total.toLocaleString()}` },
];

const catastropheCoverOptionalData = [
    { level: "Level 2", premium: `Rs ${PREMIUMS_INDIVIDUAL.catastropheLevel2.toLocaleString()}` },
    { level: "Level 3", premium: `Rs ${PREMIUMS_INDIVIDUAL.catastropheLevel3.toLocaleString()}` },
];

const monthlyPremiumFamily = [
  { category: "Main Member", option1: "Rs 1,875", option2: "Rs 2,625" },
  { category: "Main Member + 1 Dependent", option1: "Rs 2,625", option2: "Rs 3,675" },
  { category: "Main Member + 2 Dependents", option1: "Rs 3,000", option2: "Rs 4,200" },
  { category: "Main Member + 3 Dependents", option1: "Rs 3,750", option2: "Rs 5,250" },
  { category: "Main Member + 4 Dependents", option1: "Rs 4,031", option2: "Rs 5,644" },
  { category: "Main Member + 5 Dependents", option1: "Rs 4,125", option2: "Rs 5,775" },
];


export default function HealthRenewalPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<RenewalFormValues>({
    resolver: zodResolver(renewalFormSchema),
    defaultValues: {
      fullName: "",
      address: "",
      email: "",
      phoneNumber: "",
      planSelection: "",
      premiumSummaryType: undefined,
    },
  });

  const selectedPremiumSummaryType = form.watch("premiumSummaryType");

  async function onSubmit(values: RenewalFormValues) {
    setIsSubmitting(true);
    console.log("General Health Renewal Form Values:", values);

    await new Promise(resolve => setTimeout(resolve, 1000));

    toast({
      title: "Renewal Request Submitted (Simulated)",
      description: "Your health insurance renewal application has been received. This is a demonstration and no data was saved.",
      variant: "default",
    });
    form.reset();
    setIsSubmitting(false);
  }

  return (
    <div className="bg-black text-white min-h-[calc(100vh-var(--header-height)-var(--footer-height))] py-16 flex items-center justify-center" style={{'--header-height': '56px', '--footer-height': '180px'} as React.CSSProperties}>
      <div className="container mx-auto px-4 max-w-2xl">
        <Card className="bg-gray-900 border-gray-700 text-white shadow-2xl">
          <CardHeader>
            <CardTitle className="text-3xl font-bold text-center text-primary">Health Insurance Renewal</CardTitle>
            <CardDescription className="text-center text-gray-400 pt-2">
              Please complete the form below to apply for your health insurance renewal.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="fullName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter your full name" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="address"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Address</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter your full address" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="Enter your email address" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phoneNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone Number</FormLabel>
                      <FormControl>
                        <Input type="tel" placeholder="Enter your phone number" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="planSelection"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Plan Selection</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value || undefined}>
                        <FormControl>
                          <SelectTrigger className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary">
                            <SelectValue placeholder="Select a plan to renew" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="bg-gray-800 text-white border-gray-700">
                          {plans.map((plan) => (
                            <SelectItem key={plan.id} value={plan.id} className="hover:bg-gray-700 focus:bg-gray-700">
                              {plan.title}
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
                  name="premiumSummaryType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Premium Summary Type</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value || undefined}>
                        <FormControl>
                          <SelectTrigger className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary">
                            <SelectValue placeholder="Select summary type to view" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent className="bg-gray-800 text-white border-gray-700">
                          <SelectItem value="individual" className="hover:bg-gray-700 focus:bg-gray-700">Individual Membership</SelectItem>
                          <SelectItem value="family" className="hover:bg-gray-700 focus:bg-gray-700">Family Scheme</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {selectedPremiumSummaryType === "individual" && (
                  <>
                    <Card className="bg-gray-800 border-gray-700 mt-4">
                      <CardHeader>
                        <CardTitle className="text-xl text-primary">Individual Membership Premiums</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead className="text-gray-300">Category</TableHead>
                              <TableHead className="text-right text-gray-300">Option 1 Monthly</TableHead>
                              <TableHead className="text-right text-gray-300">Option 2 Monthly</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {individualPremiumsTableData.map((item, index) => (
                              <TableRow key={index} className="border-gray-700">
                                <TableCell className="text-gray-400">{item.category}</TableCell>
                                <TableCell className="text-right text-gray-400">{item.option1}</TableCell>
                                <TableCell className="text-right text-gray-400">{item.option2}</TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </CardContent>
                    </Card>

                    <Card className="bg-gray-800 border-gray-700 mt-4">
                      <CardHeader>
                        <CardTitle className="text-xl text-primary">Catastrophe Cover (Optional Add-ons)</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-gray-400 mb-4">
                          Level 1 (Rs {PREMIUMS_INDIVIDUAL.catastropheLevel1.toLocaleString()}/person) is compulsory and included in the main premium table above.
                          <br />
                          Levels 2 and 3 are optional additions per person.
                        </p>
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead className="text-gray-300">Optional Level</TableHead>
                              <TableHead className="text-right text-gray-300">Additional Monthly Premium (Per Person)</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {catastropheCoverOptionalData.map((item, index) => (
                                <TableRow key={index} className="border-gray-700">
                                <TableCell className="text-gray-400">{item.level}</TableCell>
                                <TableCell className="text-right text-gray-400">{item.premium}</TableCell>
                                </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </CardContent>
                    </Card>
                  </>
                )}

                {selectedPremiumSummaryType === "family" && (
                  <Card className="bg-gray-800 border-gray-700 mt-4">
                    <CardHeader>
                      <CardTitle className="text-xl text-primary">Family Scheme Premiums</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead className="text-gray-300">Category</TableHead>
                            <TableHead className="text-right text-gray-300">Option 1 Monthly</TableHead>
                            <TableHead className="text-right text-gray-300">Option 2 Monthly</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {monthlyPremiumFamily.map((item, index) => (
                            <TableRow key={index} className="border-gray-700">
                              <TableCell className="text-gray-400">{item.category}</TableCell>
                              <TableCell className="text-right text-gray-400">{item.option1}</TableCell>
                              <TableCell className="text-right text-gray-400">{item.option2}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </CardContent>
                  </Card>
                )}

                <Button type="submit" className="w-full bg-gradient-to-r from-[hsl(var(--btn-gradient-start))] to-[hsl(var(--btn-gradient-end))] text-primary-foreground hover:from-[hsl(var(--btn-gradient-start-hover))] hover:to-[hsl(var(--btn-gradient-end-hover))] shadow-md hover:shadow-lg rounded-md" size="lg" disabled={isSubmitting}>
                  {isSubmitting ? "Submitting..." : "Submit Renewal Application"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
        <div className="mt-8 text-center">
            <Button variant="outline" onClick={() => router.back()} className="bg-gray-800 hover:bg-gray-700 border-gray-700 text-white">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
            </Button>
        </div>
      </div>
    </div>
  );
}


    