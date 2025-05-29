
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogClose,
  DialogFooter,
  DialogTrigger, // Added DialogTrigger import
} from '@/components/ui/dialog';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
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
import { Menu, Hospital } from 'lucide-react';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState }
from 'react';
import { useRouter } from 'next/navigation';
import { useToast } from "@/hooks/use-toast";

import { loginSchema, type LoginValues } from "@/schemas/loginSchema";
import { modalRegisterFormSchema, type ModalRegisterFormValues } from "@/schemas/modalRegisterFormSchema";


const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/plans', label: 'Plans' },
  { href: '/health-renewal', label: 'Renew' },
  { href: '/contact', label: 'Contact Us' },
];

export default function Header() {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoginSubmitting, setIsLoginSubmitting] = useState(false);
  const [isRegisterSubmitting, setIsRegisterSubmitting] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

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
      firstName: "",
      lastName: "",
      age: undefined,
      gender: undefined,
      address: "",
      city: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  async function onLoginSubmit(values: LoginValues) {
    setIsLoginSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call

    if (values.email === "admin@example.com" && values.password === "password") {
      toast({
        title: "Login Successful (Simulated)",
        description: "Redirecting to plans...",
        variant: "default",
      });
      setIsModalOpen(false); // Close modal on success
      router.push('/plans');
    } else {
      toast({
        title: "Login Failed (Simulated)",
        description: "Invalid email or password.",
        variant: "destructive",
      });
    }
    setIsLoginSubmitting(false);
  }

  async function onRegisterSubmit(values: ModalRegisterFormValues) {
    setIsRegisterSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
    
    console.log("Simulated registration data:", values);
    toast({
      title: "Registration Successful (Simulated)",
      description: "Your account has been created. Redirecting to plans...",
      variant: "default",
    });
    setIsModalOpen(false); // Close modal on success
    registerForm.reset();
    router.push('/plans');
    setIsRegisterSubmitting(false);
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-black border-gray-800">
      <div className="container mx-auto px-4 flex h-14 items-center">
        <Link href="/" className="flex items-center group mr-auto">
           <span role="img" aria-label="Medical symbol" className="text-2xl text-primary mr-2">⚕️</span>
          <VisuallyHidden>
            <span className="font-bold sm:inline-block text-white transition-colors group-hover:text-accent group-hover:drop-shadow-[0_0_8px_hsl(var(--accent))] text-xl">
              MediCare Finder
            </span>
          </VisuallyHidden>
        </Link>

        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors text-gray-300 hover:text-accent hover:drop-shadow-[0_0_8px_hsl(var(--accent))]"
            >
              {link.label}
            </Link>
          ))}
          <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <DialogTrigger asChild>
              <Button className="ml-6 bg-gradient-to-r from-[hsl(var(--btn-gradient-start))] to-[hsl(var(--btn-gradient-end))] text-primary-foreground hover:from-[hsl(var(--btn-gradient-start-hover))] hover:to-[hsl(var(--btn-gradient-end-hover))] shadow-md hover:shadow-lg rounded-md">
                Login
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] bg-gray-900 border-gray-700 text-white">
              <DialogHeader>
                <DialogTitle className="text-primary text-center text-2xl">Welcome</DialogTitle>
                <DialogDescription className="text-center text-gray-400">
                  Access your MediCare Finder account or create a new one.
                </DialogDescription>
              </DialogHeader>
              <Tabs defaultValue="signin" className="w-full">
                <TabsList className="grid w-full grid-cols-2 bg-gray-800">
                  <TabsTrigger value="signin" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Sign In</TabsTrigger>
                  <TabsTrigger value="register" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Register</TabsTrigger>
                </TabsList>
                <TabsContent value="signin" className="pt-6">
                  <Form {...loginForm}>
                    <form onSubmit={loginForm.handleSubmit(onLoginSubmit)} className="space-y-6">
                      <FormField
                        control={loginForm.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                              <Input placeholder="your@email.com" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={loginForm.control}
                        name="password"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Password</FormLabel>
                            <FormControl>
                              <Input type="password" placeholder="Your password" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button type="submit" className="w-full bg-gradient-to-r from-[hsl(var(--btn-gradient-start))] to-[hsl(var(--btn-gradient-end))] text-primary-foreground hover:from-[hsl(var(--btn-gradient-start-hover))] hover:to-[hsl(var(--btn-gradient-end-hover))] shadow-md hover:shadow-lg rounded-md" disabled={isLoginSubmitting}>
                        {isLoginSubmitting ? "Signing In..." : "Sign In"}
                      </Button>
                    </form>
                  </Form>
                </TabsContent>
                <TabsContent value="register" className="pt-6">
                  <Form {...registerForm}>
                    <form onSubmit={registerForm.handleSubmit(onRegisterSubmit)} className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <FormField
                          control={registerForm.control}
                          name="firstName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>First Name</FormLabel>
                              <FormControl>
                                <Input placeholder="John" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={registerForm.control}
                          name="lastName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Last Name</FormLabel>
                              <FormControl>
                                <Input placeholder="Doe" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                       <FormField
                          control={registerForm.control}
                          name="age"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Age</FormLabel>
                              <FormControl>
                                <Input type="number" placeholder="Your age" {...field} onChange={e => field.onChange(parseInt(e.target.value,10) || undefined)} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={registerForm.control}
                          name="gender"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Gender</FormLabel>
                               <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary">
                                    <SelectValue placeholder="Select gender" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent className="bg-gray-800 text-white border-gray-700">
                                  <SelectItem value="male" className="hover:bg-gray-700 focus:bg-gray-700">Male</SelectItem>
                                  <SelectItem value="female" className="hover:bg-gray-700 focus:bg-gray-700">Female</SelectItem>
                                  <SelectItem value="other" className="hover:bg-gray-700 focus:bg-gray-700">Other</SelectItem>
                                  <SelectItem value="prefer_not_to_say" className="hover:bg-gray-700 focus:bg-gray-700">Prefer not to say</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      <FormField
                        control={registerForm.control}
                        name="address"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Address</FormLabel>
                            <FormControl>
                              <Input placeholder="123 Main St" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={registerForm.control}
                        name="city"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>City</FormLabel>
                            <FormControl>
                              <Input placeholder="Anytown" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={registerForm.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="your@email.com" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={registerForm.control}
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
                        control={registerForm.control}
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
                      <Button type="submit" className="w-full bg-gradient-to-r from-[hsl(var(--btn-gradient-start))] to-[hsl(var(--btn-gradient-end))] text-primary-foreground hover:from-[hsl(var(--btn-gradient-start-hover))] hover:to-[hsl(var(--btn-gradient-end-hover))] shadow-md hover:shadow-lg rounded-md" disabled={isRegisterSubmitting}>
                        {isRegisterSubmitting ? "Registering..." : "Register"}
                      </Button>
                    </form>
                  </Form>
                </TabsContent>
              </Tabs>
               <DialogFooter className="sm:justify-start pt-4">
                <DialogClose asChild>
                  <Button type="button" variant="outline" className="bg-gray-700 hover:bg-gray-600 border-gray-600 text-white">
                    Close
                  </Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </nav>

        {/* Mobile Navigation */}
        <div className="flex items-center md:hidden ml-auto">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Toggle Menu"
                className="text-gray-300 hover:text-accent hover:drop-shadow-[0_0_8px_hsl(var(--accent))] hover:bg-accent/10"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="pr-0 w-[250px] sm:w-[300px] bg-black text-white border-gray-800">
              <SheetHeader className="mb-6 text-left pl-6 pt-6">
                <SheetTitle>
                  <VisuallyHidden>Mobile Navigation Menu</VisuallyHidden>
                  <Link href="/" className="flex items-center group">
                     <span role="img" aria-label="Medical symbol" className="text-2xl text-primary mr-2">⚕️</span>
                    <VisuallyHidden>
                      <span className="font-bold text-white transition-colors group-hover:text-accent group-hover:drop-shadow-[0_0_8px_hsl(var(--accent))] text-xl">
                        MediCare Finder
                      </span>
                    </VisuallyHidden>
                  </Link>
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col space-y-3 pl-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-lg transition-colors text-gray-300 hover:text-accent hover:drop-shadow-[0_0_8px_hsl(var(--accent))]"
                  >
                    {link.label}
                  </Link>
                ))}
                <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                  <DialogTrigger asChild>
                    <Button className="mt-6 self-start bg-gradient-to-r from-[hsl(var(--btn-gradient-start))] to-[hsl(var(--btn-gradient-end))] text-primary-foreground hover:from-[hsl(var(--btn-gradient-start-hover))] hover:to-[hsl(var(--btn-gradient-end-hover))] shadow-md hover:shadow-lg rounded-md">
                      Login
                    </Button>
                  </DialogTrigger>
                  {/* DialogContent for mobile login/register can be the same as desktop or a simplified version */}
                   <DialogContent className="sm:max-w-[425px] bg-gray-900 border-gray-700 text-white">
                    <DialogHeader>
                        <DialogTitle className="text-primary text-center text-2xl">Welcome</DialogTitle>
                        <DialogDescription className="text-center text-gray-400">
                        Access your MediCare Finder account or create a new one.
                        </DialogDescription>
                    </DialogHeader>
                    <Tabs defaultValue="signin" className="w-full">
                        <TabsList className="grid w-full grid-cols-2 bg-gray-800">
                        <TabsTrigger value="signin" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Sign In</TabsTrigger>
                        <TabsTrigger value="register" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Register</TabsTrigger>
                        </TabsList>
                        <TabsContent value="signin" className="pt-6">
                        <Form {...loginForm}>
                            <form onSubmit={loginForm.handleSubmit(onLoginSubmit)} className="space-y-6">
                            <FormField
                                control={loginForm.control}
                                name="email"
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Email</FormLabel>
                                    <FormControl>
                                    <Input placeholder="your@email.com" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                            <FormField
                                control={loginForm.control}
                                name="password"
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Password</FormLabel>
                                    <FormControl>
                                    <Input type="password" placeholder="Your password" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                            <Button type="submit" className="w-full bg-gradient-to-r from-[hsl(var(--btn-gradient-start))] to-[hsl(var(--btn-gradient-end))] text-primary-foreground hover:from-[hsl(var(--btn-gradient-start-hover))] hover:to-[hsl(var(--btn-gradient-end-hover))] shadow-md hover:shadow-lg rounded-md" disabled={isLoginSubmitting}>
                                {isLoginSubmitting ? "Signing In..." : "Sign In"}
                            </Button>
                            </form>
                        </Form>
                        </TabsContent>
                        <TabsContent value="register" className="pt-6">
                         <Form {...registerForm}>
                            <form onSubmit={registerForm.handleSubmit(onRegisterSubmit)} className="space-y-4">
                            {/* Replicated Register Form Fields for Mobile Dialog */}
                            <div className="grid grid-cols-2 gap-4">
                                <FormField control={registerForm.control} name="firstName" render={({ field }) => ( <FormItem><FormLabel>First Name</FormLabel><FormControl><Input placeholder="John" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" /></FormControl><FormMessage /></FormItem>)} />
                                <FormField control={registerForm.control} name="lastName" render={({ field }) => ( <FormItem><FormLabel>Last Name</FormLabel><FormControl><Input placeholder="Doe" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" /></FormControl><FormMessage /></FormItem>)} />
                            </div>
                            <FormField control={registerForm.control} name="age" render={({ field }) => ( <FormItem><FormLabel>Age</FormLabel><FormControl><Input type="number" placeholder="Your age" {...field} onChange={e => field.onChange(parseInt(e.target.value,10) || undefined)} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" /></FormControl><FormMessage /></FormItem>)} />
                            <FormField control={registerForm.control} name="gender" render={({ field }) => ( <FormItem><FormLabel>Gender</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary"><SelectValue placeholder="Select gender" /></SelectTrigger></FormControl><SelectContent className="bg-gray-800 text-white border-gray-700"><SelectItem value="male" className="hover:bg-gray-700 focus:bg-gray-700">Male</SelectItem><SelectItem value="female" className="hover:bg-gray-700 focus:bg-gray-700">Female</SelectItem><SelectItem value="other" className="hover:bg-gray-700 focus:bg-gray-700">Other</SelectItem><SelectItem value="prefer_not_to_say" className="hover:bg-gray-700 focus:bg-gray-700">Prefer not to say</SelectItem></SelectContent></Select><FormMessage /></FormItem>)} />
                            <FormField control={registerForm.control} name="address" render={({ field }) => ( <FormItem><FormLabel>Address</FormLabel><FormControl><Input placeholder="123 Main St" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" /></FormControl><FormMessage /></FormItem>)} />
                            <FormField control={registerForm.control} name="city" render={({ field }) => ( <FormItem><FormLabel>City</FormLabel><FormControl><Input placeholder="Anytown" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" /></FormControl><FormMessage /></FormItem>)} />
                            <FormField control={registerForm.control} name="email" render={({ field }) => ( <FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" placeholder="your@email.com" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" /></FormControl><FormMessage /></FormItem>)} />
                            <FormField control={registerForm.control} name="password" render={({ field }) => ( <FormItem><FormLabel>Password</FormLabel><FormControl><Input type="password" placeholder="Create a password" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" /></FormControl><FormMessage /></FormItem>)} />
                            <FormField control={registerForm.control} name="confirmPassword" render={({ field }) => ( <FormItem><FormLabel>Confirm Password</FormLabel><FormControl><Input type="password" placeholder="Confirm your password" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" /></FormControl><FormMessage /></FormItem>)} />
                            <Button type="submit" className="w-full bg-gradient-to-r from-[hsl(var(--btn-gradient-start))] to-[hsl(var(--btn-gradient-end))] text-primary-foreground hover:from-[hsl(var(--btn-gradient-start-hover))] hover:to-[hsl(var(--btn-gradient-end-hover))] shadow-md hover:shadow-lg rounded-md" disabled={isRegisterSubmitting}>
                                {isRegisterSubmitting ? "Registering..." : "Register"}
                            </Button>
                            </form>
                        </Form>
                        </TabsContent>
                    </Tabs>
                    <DialogFooter className="sm:justify-start pt-4">
                        <DialogClose asChild>
                        <Button type="button" variant="outline" className="bg-gray-700 hover:bg-gray-600 border-gray-600 text-white">
                            Close
                        </Button>
                        </DialogClose>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
