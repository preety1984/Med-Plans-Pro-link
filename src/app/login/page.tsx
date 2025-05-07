
'use client'; // Required for react-hook-form and client-side interactions

import Link from 'next/link';
import Image from 'next/image';
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import React from 'react';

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

export default function LoginPage() {
  const { toast } = useToast();

  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  function onSubmit(values: z.infer<typeof loginSchema>) {
    // Simulate login attempt
    console.log(values);
    // Replace with actual login logic
    toast({
      title: "Login Attempt",
      description: "Simulating login... (Check console for values)",
    });
    // Example of potential success/error handling:
    // if (loginSuccess) {
    //   router.push('/dashboard'); // Redirect on success
    // } else {
    //   toast({ title: "Login Failed", description: "Invalid email or password.", variant: "destructive" });
    // }
  }

  return (
    <div className="flex flex-col lg:flex-row items-center justify-center min-h-[calc(100vh-var(--header-height)-var(--footer-height))] py-12 px-4 sm:px-6 lg:px-8 bg-black text-white" style={{'--header-height': '56px', '--footer-height': '180px'} as React.CSSProperties}>
      <div className="lg:w-1/2 flex justify-center mb-8 lg:mb-0 lg:mr-12">
        <Image
          src="https://img.freepik.com/free-vector/login-concept-illustration_114360-739.jpg?t=st=1717590043~exp=1717593643~hmac=b9c714f151f6285c5ac5de802e05107357e589f4cf09e58281d527095c2ae854&w=740"
          alt="Login illustration"
          width={500}
          height={500}
          className="rounded-lg object-contain"
          data-ai-hint="login security"
        />
      </div>
      <Card className="w-full max-w-md lg:w-1/2 bg-gray-900 border-gray-700 text-white">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-2xl font-bold">Login</CardTitle>
          <CardDescription className="text-gray-400">
            Access your MediCare Finder account. New user?{' '}
            <Button variant="link" className="p-0 h-auto text-primary" asChild>
                <Link href="#">Register</Link>
            </Button>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email Address</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="Enter your email" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-400 focus:ring-primary" />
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
                      <Input type="password" placeholder="Enter your password" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-400 focus:ring-primary" />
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
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          className="border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel className="font-normal">
                          Remember me
                        </FormLabel>
                      </div>
                    </FormItem>
                  )}
                />
                 <Button variant="link" className="p-0 h-auto text-sm text-primary" asChild>
                    <Link href="#">Forgot password?</Link>
                 </Button>
              </div>
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Sign In</Button>
            </form>
          </Form>
        </CardContent>
        {/* Optional: Add social login buttons */}
        {/* <CardFooter className="flex flex-col space-y-2">
           <p className="text-xs text-muted-foreground">Or sign in with</p>
           <div className="flex gap-2">
            <Button variant="outline" size="icon"><Github className="h-4 w-4" /></Button>
            <Button variant="outline" size="icon"><Chrome className="h-4 w-4" /></Button>
           </div>
        </CardFooter> */}
      </Card>
    </div>
  );
}

