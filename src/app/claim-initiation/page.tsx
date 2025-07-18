
'use client';

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import React, { useState } from 'react';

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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Textarea } from "@/components/ui/textarea";
import Link from "next/link";
import { HelpCircle, UploadCloud, Hourglass, CheckCircle, FilePlus } from "lucide-react";

const claimFormSchema = z.object({
  claimType: z.string({ required_error: "Please select a claim type." }),
  policyHolderName: z.string().min(2, "Policy holder name is required."),
  policyNumber: z.string().min(5, "A valid policy number is required."),
  dateOfService: z.string().regex(/^\d{2}\/\d{2}\/\d{4}$/, "Date must be in DD/MM/YYYY format."),
  diagnosis: z.string().min(5, "Please provide a brief diagnosis or reason for the claim."),
  totalAmount: z.coerce.number().min(0, "Amount must be a positive number."),
  receiptImage: z.any().optional(), // File upload validation is complex with Zod alone
});

type ClaimFormValues = z.infer<typeof claimFormSchema>;

const topNavLinks = [
    { href: "/claim-initiation", text: "Claim Initiation", icon: FilePlus },
    { href: "#receipt-upload", text: "Claim Upload", icon: UploadCloud },
    { href: "/faq", text: "Claim Process", icon: Hourglass },
    { href: "#", text: "Claim Status", icon: CheckCircle },
    { href: "/contact", text: "Claim Helpdesk", icon: HelpCircle },
];

export default function ClaimInitiationPage() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fileName, setFileName] = useState("");

  const form = useForm<ClaimFormValues>({
    resolver: zodResolver(claimFormSchema),
    defaultValues: {
      claimType: undefined,
      policyHolderName: "",
      policyNumber: "",
      dateOfService: "",
      diagnosis: "",
      totalAmount: 0,
    },
  });

  async function onSubmit(values: ClaimFormValues) {
    setIsSubmitting(true);
    console.log("Simulating claim submission:", values);

    // Simulate submission
    await new Promise(resolve => setTimeout(resolve, 1500));

    toast({
      title: "Claim Submitted Successfully (Simulated)",
      description: "Your claim has been received for processing. This is a demonstration and no data was saved.",
      variant: "default",
    });

    form.reset();
    setFileName("");
    setIsSubmitting(false);
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFileName(file.name);
      // Handle file in form state if needed
      form.setValue('receiptImage', file);
    } else {
      setFileName("");
      form.setValue('receiptImage', null);
    }
  };


  return (
    <div className="bg-black text-white min-h-[calc(100vh-var(--header-height)-var(--footer-height))] py-12" style={{'--header-height': '56px', '--footer-height': '180px'} as React.CSSProperties}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-primary mb-2">Health Insurance Claim Initiation</h1>
          <p className="text-lg text-gray-300">Submit and manage your health insurance claims with ease.</p>
        </div>

        <div className="flex flex-col items-center gap-8">
            {/* Top Navigation Bar */}
            <nav className="w-full max-w-5xl bg-[#0c1a2b] p-2 rounded-lg shadow-lg">
                <div className="flex items-center justify-around flex-wrap">
                    {topNavLinks.map((link) => (
                        <Link key={link.text} href={link.href} passHref>
                            <Button
                                variant="ghost"
                                className={`flex flex-col sm:flex-row items-center gap-2 p-3 h-auto text-white hover:bg-primary/20 hover:text-white transition-colors duration-200 ${link.href === "/claim-initiation" ? "bg-primary/20 font-semibold" : "font-normal"}`}
                            >
                                <link.icon className="h-5 w-5" />
                                <span>{link.text}</span>
                            </Button>
                        </Link>
                    ))}
                </div>
            </nav>
            
            {/* Main Content: Claim Form */}
            <main id="claim-form" className="w-full max-w-5xl">
                <Card className="bg-gray-900 border-gray-700 text-white">
                    <CardHeader>
                        <CardTitle className="text-2xl">Submit a New Claim</CardTitle>
                        <CardDescription className="text-gray-400">Please fill out all fields accurately.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                <FormField
                                    control={form.control}
                                    name="claimType"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Claim Type</FormLabel>
                                            <Select onValueChange={field.onChange} value={field.value}>
                                                <FormControl>
                                                    <SelectTrigger className="bg-gray-800 border-gray-700">
                                                        <SelectValue placeholder="Select Claim Type" />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent className="bg-gray-800 text-white border-gray-700">
                                                    <SelectItem value="inpatient">In-patient Claim</SelectItem>
                                                    <SelectItem value="outpatient">Out-patient Claim</SelectItem>
                                                    <SelectItem value="maternity">Maternity Claim</SelectItem>
                                                    <SelectItem value="other">Other</SelectItem>
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <FormField control={form.control} name="policyHolderName" render={({ field }) => (
                                        <FormItem><FormLabel>Policy Holder Name</FormLabel><FormControl><Input placeholder="John Doe" {...field} className="bg-gray-800 border-gray-700" /></FormControl><FormMessage /></FormItem>
                                    )}/>
                                    <FormField control={form.control} name="policyNumber" render={({ field }) => (
                                        <FormItem><FormLabel>Policy Number</FormLabel><FormControl><Input placeholder="POL123456" {...field} className="bg-gray-800 border-gray-700" /></FormControl><FormMessage /></FormItem>
                                    )}/>
                                </div>
                                
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <FormField control={form.control} name="dateOfService" render={({ field }) => (
                                        <FormItem><FormLabel>Date of Service</FormLabel><FormControl><Input placeholder="dd/mm/yyyy" {...field} className="bg-gray-800 border-gray-700" /></FormControl><FormMessage /></FormItem>
                                    )}/>
                                    <FormField control={form.control} name="totalAmount" render={({ field }) => (
                                        <FormItem><FormLabel>Total Amount (Rs)</FormLabel><FormControl><Input type="number" placeholder="5000" {...field} className="bg-gray-800 border-gray-700" /></FormControl><FormMessage /></FormItem>
                                    )}/>
                                </div>

                                <FormField control={form.control} name="diagnosis" render={({ field }) => (
                                    <FormItem><FormLabel>Diagnosis</FormLabel><FormControl><Textarea placeholder="Briefly describe the diagnosis or medical reason for the service..." {...field} className="bg-gray-800 border-gray-700" /></FormControl><FormMessage /></FormItem>
                                )}/>
                                
                                <FormItem id="receipt-upload">
                                    <FormLabel>Receipt Image</FormLabel>
                                    <FormControl>
                                        <div className="relative">
                                            <Input
                                                id="receiptImage"
                                                type="file"
                                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                                onChange={handleFileChange}
                                                accept="image/*,.pdf"
                                            />
                                            <label
                                                htmlFor="receiptImage"
                                                className="flex items-center justify-center w-full h-24 px-4 text-center border-2 border-dashed rounded-md cursor-pointer bg-gray-800 border-gray-600 text-gray-400 hover:bg-gray-700"
                                            >
                                                {fileName ? (
                                                    <span>{fileName}</span>
                                                ) : (
                                                    <div className="flex flex-col items-center">
                                                        <UploadCloud className="w-6 h-6 mb-1" />
                                                        <span>Click to upload or drag and drop</span>
                                                        <span className="text-xs">PNG, JPG, PDF (MAX. 5MB)</span>
                                                    </div>
                                                )}
                                            </label>
                                        </div>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>

                                <Button type="submit" className="w-full" disabled={isSubmitting}>
                                    {isSubmitting ? "Submitting..." : "Submit Claim"}
                                </Button>
                            </form>
                        </Form>
                    </CardContent>
                </Card>
            </main>
        </div>
      </div>
    </div>
  );
}
