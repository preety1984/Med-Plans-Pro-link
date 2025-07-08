'use client';

import Image from 'next/image';
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Terminal } from 'lucide-react';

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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useAuth } from '@/context/AuthContext';
import { loginSchema, type LoginValues } from "@/schemas/loginSchema";
import { modalRegisterFormSchema, type ModalRegisterFormValues } from "@/schemas/modalRegisterFormSchema";
import { registerUser } from '@/actions/authActions';

export default function LoginPage() {
  const { toast } = useToast();
  const router = useRouter();
  const auth = useAuth();
  const [isLoginSubmitting, setIsLoginSubmitting] = useState(false);
  const [isRegisterSubmitting, setIsRegisterSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);


  const loginForm = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const registerForm = useForm<ModalRegisterFormValues>({
    resolver: zodResolver(modalRegisterFormSchema),
    defaultValues: {
      username: "",
      firstName: "",
      lastName: "",
      age: undefined,
      gender: undefined,
      address: "",
      city: "",
      country: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  async function onLoginSubmit(values: LoginValues) {
    setIsLoginSubmitting(true);
    try {
        await auth.login(values);
        // Redirection is now handled by the useEffect in AuthContext or the special admin login
    } catch (error) {
        // Error is handled and toasted in auth.login, so just log it here
        console.error("Login submission failed", error);
    } finally {
        setIsLoginSubmitting(false);
    }
  }

  async function onRegisterSubmit(values: ModalRegisterFormValues) {
    setIsRegisterSubmitting(true);
    try {
      const result = await registerUser(values);
      if (result.success && result.user) {
        toast({ title: "Registration Successful", description: "You can now log in.", variant: "default" });
        // Log the new user in automatically
        await auth.login({ email: values.email, password: values.password });
        // The AuthContext will handle redirection after login
      } else {
        toast({ title: "Registration Failed", description: result.error || "An unknown error occurred.", variant: "destructive" });
      }
    } catch (error) {
        const message = error instanceof Error ? error.message : "An unknown error occurred.";
        toast({ title: "Registration Failed", description: message, variant: "destructive" });
    } finally {
        setIsRegisterSubmitting(false);
    }
  }

  return (
    <div className="bg-black text-white min-h-[calc(100vh-var(--header-height)-var(--footer-height))] py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center" style={{'--header-height': '56px', '--footer-height': '180px'} as React.CSSProperties}>
      <div className="flex flex-col lg:flex-row items-center justify-center w-full max-w-4xl gap-8 lg:gap-16">
        <div className="lg:w-1/2 flex justify-center">
          <div className="bg-gray-900 p-5 rounded-lg shadow-lg">
            <Image
              src="https://img.freepik.com/free-vector/login-concept-illustration_114360-739.jpg?t=st=1717590043~exp=1717593643~hmac=b9c714f151f6285c5ac5de802e05107357e589f4cf09e58281d527095c2ae854&w=740"
              alt="Login illustration with security theme"
              width={400}
              height={400}
              className="rounded-lg object-contain"
              data-ai-hint="login security illustration dark theme"
            />
          </div>
        </div>
        <Card className="w-full lg:w-1/2 max-w-md bg-gray-900 border-gray-700 text-white shadow-2xl">
          <CardHeader className="space-y-1 text-center">
            <CardTitle className="text-3xl font-bold text-primary">Welcome</CardTitle>
            <CardDescription className="text-gray-400">
              Sign in to your account or create a new one.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {!auth.isFirebaseConfigured && (
              <Alert variant="destructive" className="mb-6">
                <Terminal className="h-4 w-4" />
                <AlertTitle>Firebase Not Configured</AlertTitle>
                <AlertDescription>
                  Registration is disabled. Use the temporary admin login below to access the dashboard.
                </AlertDescription>
              </Alert>
            )}
            <Tabs defaultValue="signin" className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-gray-800 mb-6">
                <TabsTrigger value="signin" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Sign In</TabsTrigger>
                <TabsTrigger value="register" disabled={!auth.isFirebaseConfigured} className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Register</TabsTrigger>
              </TabsList>
              <TabsContent value="signin">
                <Form {...loginForm}>
                  <form onSubmit={loginForm.handleSubmit(onLoginSubmit)} className="space-y-6">
                    <FormField control={loginForm.control} name="email" render={({ field }) => ( <FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" placeholder="Enter your email" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" /></FormControl><FormMessage /></FormItem>)} />
                     <FormField
                      control={loginForm.control}
                      name="password"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Password</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Input
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                {...field}
                                className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary pr-10"
                              />
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="absolute inset-y-0 right-0 h-full px-3 py-2 hover:bg-transparent"
                                onClick={() => setShowPassword(!showPassword)}
                              >
                                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                              </Button>
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" className="w-full bg-gradient-to-r from-[hsl(var(--btn-gradient-start))] to-[hsl(var(--btn-gradient-end))] text-primary-foreground hover:from-[hsl(var(--btn-gradient-start-hover))] hover:to-[hsl(var(--btn-gradient-end-hover))] shadow-md hover:shadow-lg rounded-md" size="lg" disabled={isLoginSubmitting}>
                      {isLoginSubmitting ? "Signing In..." : "Sign In"}
                    </Button>
                  </form>
                </Form>
              </TabsContent>
              <TabsContent value="register">
                <Form {...registerForm}>
                  <form onSubmit={registerForm.handleSubmit(onRegisterSubmit)} className="space-y-4">
                    <FormField control={registerForm.control} name="username" render={({ field }) => ( <FormItem><FormLabel>Username</FormLabel><FormControl><Input placeholder="Choose a username" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" /></FormControl><FormMessage /></FormItem>)} />
                    <div className="grid grid-cols-2 gap-4">
                        <FormField control={registerForm.control} name="firstName" render={({ field }) => ( <FormItem><FormLabel>First Name</FormLabel><FormControl><Input placeholder="John" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" /></FormControl><FormMessage /></FormItem>)} />
                        <FormField control={registerForm.control} name="lastName" render={({ field }) => ( <FormItem><FormLabel>Last Name</FormLabel><FormControl><Input placeholder="Doe" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" /></FormControl><FormMessage /></FormItem>)} />
                    </div>
                    <FormField control={registerForm.control} name="email" render={({ field }) => ( <FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" placeholder="your@email.com" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" /></FormControl><FormMessage /></FormItem>)} />
                    
                    <FormField
                      control={registerForm.control}
                      name="password"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Password</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Input
                                type={showPassword ? "text" : "password"}
                                placeholder="Create a password"
                                {...field}
                                className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary pr-10"
                              />
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="absolute inset-y-0 right-0 h-full px-3 py-2 hover:bg-transparent"
                                onClick={() => setShowPassword(!showPassword)}
                              >
                                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                              </Button>
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={registerForm.control}
                      name="confirmPassword"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Confirm Password</FormLabel>
                          <FormControl>
                             <div className="relative">
                              <Input
                                type={showConfirmPassword ? "text" : "password"}
                                placeholder="Confirm your password"
                                {...field}
                                className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary pr-10"
                              />
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="absolute inset-y-0 right-0 h-full px-3 py-2 hover:bg-transparent"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                              >
                                {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                              </Button>
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <div className="grid grid-cols-2 gap-4">
                      <FormField control={registerForm.control} name="age" render={({ field }) => ( <FormItem><FormLabel>Age</FormLabel><FormControl><Input type="number" placeholder="Your age" {...field} value={field.value ?? ''} onChange={e => field.onChange(e.target.valueAsNumber)} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" /></FormControl><FormMessage /></FormItem>)} />
                      <FormField control={registerForm.control} name="gender" render={({ field }) => ( <FormItem><FormLabel>Gender</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary"><SelectValue placeholder="Select gender" /></SelectTrigger></FormControl><SelectContent className="bg-gray-800 text-white border-gray-700"><SelectItem value="male">Male</SelectItem><SelectItem value="female">Female</SelectItem><SelectItem value="other">Other</SelectItem></SelectContent></Select><FormMessage /></FormItem>)} />
                    </div>
                    <FormField control={registerForm.control} name="address" render={({ field }) => ( <FormItem><FormLabel>Address</FormLabel><FormControl><Input placeholder="123 Main St" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" /></FormControl><FormMessage /></FormItem>)} />
                    <div className="grid grid-cols-2 gap-4">
                      <FormField control={registerForm.control} name="city" render={({ field }) => ( <FormItem><FormLabel>City</FormLabel><FormControl><Input placeholder="Anytown" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" /></FormControl><FormMessage /></FormItem>)} />
                      <FormField control={registerForm.control} name="country" render={({ field }) => ( <FormItem><FormLabel>Country</FormLabel><FormControl><Input placeholder="Your Country" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" /></FormControl><FormMessage /></FormItem>)} />
                    </div>
                    <Button type="submit" className="w-full bg-gradient-to-r from-[hsl(var(--btn-gradient-start))] to-[hsl(var(--btn-gradient-end))] text-primary-foreground hover:from-[hsl(var(--btn-gradient-start-hover))] hover:to-[hsl(var(--btn-gradient-end-hover))] shadow-md hover:shadow-lg rounded-md" size="lg" disabled={isRegisterSubmitting}>
                      {isRegisterSubmitting ? "Registering..." : "Register"}
                    </Button>
                  </form>
                </Form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
