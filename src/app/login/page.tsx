
'use client'; 

import Link from 'next/link';
import Image from 'next/image';
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import React, { useState } from 'react'; 
import { useRouter } from 'next/navigation'; // Added for redirection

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
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const loginSchema = z.object({
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  password: z.string().min(6, {
    message: "Password must be at least 6 characters.",
  }),
  rememberMe: z.boolean().optional(),
});

type LoginValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const { toast } = useToast();
  const router = useRouter(); // Initialize router
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  async function onSubmit(values: LoginValues) {
    setIsSubmitting(true);
    // Simulate login as backend is removed
    await new Promise(resolve => setTimeout(resolve, 1000)); 

    // For demonstration, assume login is successful if email is "admin@example.com"
    // In a real app without backend, this would be purely client-side or placeholder
    if (values.email === "admin@example.com" && values.password === "password") {
        toast({
            title: "Login Successful (Simulated)",
            description: "You are being redirected to the dashboard.",
            variant: "default",
        });
        // Redirect to dashboard page on successful "simulated" login
        router.push('/dashboard');
    } else {
        toast({
            title: "Login Failed (Simulated)",
            description: "Invalid credentials for simulated login. Try admin@example.com and password.",
            variant: "destructive",
        });
    }
    
    // form.reset(); // Optionally reset form, or keep values for user to correct
    setIsSubmitting(false);
  }

  return (
    <div className="bg-black text-white min-h-[calc(100vh-var(--header-height)-var(--footer-height))] py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center" style={{'--header-height': '56px', '--footer-height': '180px'} as React.CSSProperties}>
      <div className="flex flex-col lg:flex-row items-center justify-center w-full max-w-4xl gap-8 lg:gap-16">
        <div className="lg:w-1/2 flex justify-center">
          <Image
            src="https://img.freepik.com/free-vector/login-concept-illustration_114360-739.jpg?t=st=1717590043~exp=1717593643~hmac=b9c714f151f6285c5ac5de802e05107357e589f4cf09e58281d527095c2ae854&w=740"
            alt="Login illustration with security theme"
            width={450}
            height={450}
            className="rounded-lg object-contain"
            data-ai-hint="login security"
          />
        </div>
        <Card className="w-full lg:w-1/2 max-w-md bg-gray-900 border-gray-700 text-white shadow-2xl">
          <CardHeader className="space-y-1 text-center">
            <CardTitle className="text-3xl font-bold text-primary">Welcome Back</CardTitle>
            <CardDescription className="text-gray-400">
              Access your MediCare Finder account. New user?{' '}
              <Button variant="link" className="p-0 h-auto text-primary hover:text-accent" asChild>
                  <Link href="#">Register</Link>
              </Button>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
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
                        <Input type="password" placeholder="Enter your password" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="flex items-center justify-between">
                  <FormField
                    control={form.control}
                    name="rememberMe"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-center space-x-2">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            id="rememberMe"
                            className="border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
                          />
                        </FormControl>
                        <FormLabel htmlFor="rememberMe" className="font-normal text-sm text-gray-300 cursor-pointer"> 
                          Remember me
                        </FormLabel>
                      </FormItem>
                    )}
                  />
                   <Button variant="link" className="p-0 h-auto text-sm text-primary hover:text-accent" asChild>
                      <Link href="#">Forgot password?</Link>
                   </Button>
                </div>
                <Button type="submit" className="w-full bg-gradient-to-r from-[hsl(var(--btn-gradient-start))] to-[hsl(var(--btn-gradient-end))] text-primary-foreground hover:from-[hsl(var(--btn-gradient-start-hover))] hover:to-[hsl(var(--btn-gradient-end-hover))] shadow-md hover:shadow-lg rounded-md" size="lg" disabled={isSubmitting}>
                  {isSubmitting ? "Signing In..." : "Sign In"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

