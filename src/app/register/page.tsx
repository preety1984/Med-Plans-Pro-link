
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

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
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { registerFormSchema, type RegisterFormValues } from "@/schemas/registerFormSchema";

export default function RegisterPage() {
  const { toast } = useToast();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  async function onSubmit(values: RegisterFormValues) {
    setIsSubmitting(true);
    // Simulate registration
    await new Promise(resolve => setTimeout(resolve, 1000));

    // In a real app, you would call your backend API here to create the user
    console.log("Simulated registration data:", values);

    toast({
        title: "Registration Successful (Simulated)",
        description: "Your account has been created. You can now log in.",
        variant: "default",
    });
    // Optionally redirect to login page or dashboard
    // router.push('/login'); 
    form.reset();
    setIsSubmitting(false);
  }

  return (
    <div className="bg-black text-white min-h-[calc(100vh-var(--header-height)-var(--footer-height))] py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center" style={{'--header-height': '56px', '--footer-height': '180px'} as React.CSSProperties}>
      <div className="flex flex-col lg:flex-row items-center justify-center w-full max-w-4xl gap-8 lg:gap-16">
        <div className="lg:w-1/2 flex justify-center">
          <div className="bg-gray-900 p-5 rounded-lg shadow-lg">
            <Image
              src="https://img.freepik.com/free-vector/sign-up-concept-illustration_114360-7875.jpg?t=st=1717593114~exp=1717596714~hmac=3298b5f9f92831442b629518c1a98073687086768157aa1cad20061a026418f0&w=740"
              alt="Registration illustration with security theme"
              width={400}
              height={400}
              className="rounded-lg object-contain"
              data-ai-hint="registration security illustration dark theme"
            />
          </div>
        </div>
        <Card className="w-full lg:w-1/2 max-w-md bg-gray-900 border-gray-700 text-white shadow-2xl">
          <CardHeader className="space-y-1 text-center">
            <CardTitle className="text-3xl font-bold text-primary">Create an Account</CardTitle>
            <CardDescription className="text-gray-400">
              Join MediCare Finder today! Already have an account?{' '}
              <Button variant="link" className="p-0 h-auto text-primary hover:text-accent" asChild>
                  <Link href="/login">Sign In</Link>
              </Button>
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
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="Enter your email" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Password</FormLabel>
                      <FormControl>
                        <Input type="password" placeholder="Create a password" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Confirm Password</FormLabel>
                      <FormControl>
                        <Input type="password" placeholder="Confirm your password" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full bg-gradient-to-r from-[hsl(var(--btn-gradient-start))] to-[hsl(var(--btn-gradient-end))] text-primary-foreground hover:from-[hsl(var(--btn-gradient-start-hover))] hover:to-[hsl(var(--btn-gradient-end-hover))] shadow-md hover:shadow-lg rounded-md" size="lg" disabled={isSubmitting}>
                  {isSubmitting ? "Creating Account..." : "Create Account"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
