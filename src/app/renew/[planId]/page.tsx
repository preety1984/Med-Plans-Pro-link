
'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from 'react';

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
import { useToast } from "@/hooks/use-toast";
import { renewalFormSchema, type RenewalFormValues } from "@/schemas/renewalFormSchema";
import { plans } from '@/lib/plansData';
import { ArrowLeft } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { submitRenewal } from "@/actions/renewalActions";


export default function RenewalPage() {
  const router = useRouter();
  const params = useParams();
  const { toast } = useToast();
  const { user } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const planId = typeof params.planId === 'string' ? decodeURIComponent(params.planId) : undefined;
  
  const form = useForm<RenewalFormValues>({
    resolver: zodResolver(renewalFormSchema),
    defaultValues: {
      fullName: user?.name || "",
      address: user?.address || "",
      email: user?.email || "",
      phoneNumber: "",
      planSelection: planId || undefined,
    },
  });

  useEffect(() => {
    if (planId) {
      form.setValue("planSelection", planId);
    }
    if(user) {
        form.setValue("fullName", user.name || "");
        form.setValue("address", user.address || "");
        form.setValue("email", user.email || "");
    }
  }, [planId, form, user]);

  async function onSubmit(values: RenewalFormValues) {
    if (!user) {
        toast({ title: "Not Authenticated", description: "You must be logged in to submit a renewal.", variant: "destructive" });
        return;
    }
    setIsSubmitting(true);
    
    const result = await submitRenewal(user.id, values);

    if (result.success) {
      toast({
        title: "Renewal Submitted!",
        description: result.success,
        variant: "default",
      });
      form.reset();
      router.push('/my-applications');
    } else {
      toast({
        title: "Submission Failed",
        description: result.error || "An unknown error occurred.",
        variant: "destructive",
      });
    }
    setIsSubmitting(false);
  }

  return (
    <div className="bg-black text-white min-h-[calc(100vh-var(--header-height)-var(--footer-height))] py-16 flex items-center justify-center" style={{'--header-height': '56px', '--footer-height': '180px'} as React.CSSProperties}>
      <div className="container mx-auto px-4 max-w-2xl">
        <Button variant="outline" onClick={() => router.back()} className="mb-8 bg-gray-800 hover:bg-gray-700 border-gray-700 text-white">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Plans
        </Button>
        <Card className="bg-gray-900 border-gray-700 text-white shadow-2xl">
          <CardHeader>
            <CardTitle className="text-3xl font-bold text-center text-primary">Renew Your Plan</CardTitle>
            <CardDescription className="text-center text-gray-400 pt-2">
              Complete the form below to renew your MediCare Finder insurance plan.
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
                      <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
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
                <Button type="submit" className="w-full bg-gradient-to-r from-[hsl(var(--btn-gradient-start))] to-[hsl(var(--btn-gradient-end))] text-primary-foreground hover:from-[hsl(var(--btn-gradient-start-hover))] hover:to-[hsl(var(--btn-gradient-end-hover))] shadow-md hover:shadow-lg rounded-md" size="lg" disabled={isSubmitting}>
                  {isSubmitting ? "Submitting..." : "Submit Renewal"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
