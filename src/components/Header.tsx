
'use client';

import Link from 'next/link';
import Image from 'next/image'; // Import next/image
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
  DialogClose,
  DialogFooter,
  DialogTrigger,
  DialogTitle,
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
import { Menu, LogOut } from 'lucide-react';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import React from 'react'; // Removed useState, useEffect for local logo
import { useRouter } from 'next/navigation';
import { useToast } from "@/hooks/use-toast";
import { useAuth } from '@/context/AuthContext';

import { loginSchema, type LoginValues } from "@/schemas/loginSchema"; // Assuming this is for the modal
import { modalRegisterFormSchema, type ModalRegisterFormValues } from "@/schemas/modalRegisterFormSchema";
// Removed local import for generateLogo as it's now in AuthContext

const navLinks = [
  { href: '/plans', label: 'Plans' },
  { href: '/health-renewal', label: 'Renew' },
  { href: '/contact', label: 'Contact Us' },
];

export default function Header() {
  const router = useRouter();
  const { toast } = useToast();
  const auth = useAuth(); // Consumes AuthContext, including logoSrc and isLogoLoading

  const [isLoginSubmitting, setIsLoginSubmitting] = React.useState(false);
  const [isRegisterSubmitting, setIsRegisterSubmitting] = React.useState(false);
  // Local logoSrc and useEffect for logo generation removed

  const loginForm = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      // rememberMe: false, // Assuming loginSchema might not have rememberMe for modal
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
      await new Promise(resolve => setTimeout(resolve, 1000)); 
      // Simulate login based on email; can be expanded
      const isAdmin = values.email === "admin@example.com";
      const simulatedUser = { 
        id: String(Date.now()), 
        email: values.email, 
        name: values.email.split('@')[0],
        isAdmin: isAdmin
      };
      auth.login(simulatedUser, auth.isLoginModalOpen ? router.pathname : '/plans'); // Pass current path or default
      
      toast({
        title: "Login Successful (Simulated)",
        description: "Redirecting...",
        variant: "default",
      });
      // Modal closure and redirection handled by auth.login
    } catch (error) {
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
    try {
      await new Promise(resolve => setTimeout(resolve, 1000)); 
      console.log("Simulated registration data:", values);
      const simulatedUser = {
        id: String(Date.now()),
        email: values.email,
        name: `${values.firstName} ${values.lastName}`,
        isAdmin: false
      };
      auth.login(simulatedUser, auth.isLoginModalOpen ? router.pathname : '/plans'); // Pass current path or default
      
      toast({
        title: "Registration Successful (Simulated)",
        description: "Your account has been created. Redirecting...",
        variant: "default",
      });
      registerForm.reset();
      // Modal closure and redirection handled by auth.login
    } catch (error) {
       toast({
        title: "Registration Failed",
        description: "Could not create your account. Please try again.",
        variant: "destructive",
      });
    }
    setIsRegisterSubmitting(false);
  }
  
  const handlePlansClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!auth.user) {
      event.preventDefault();
      toast({
        title: "Authentication Required",
        description: "Please log in or register to view available insurance plans.",
        variant: "destructive"
      });
      auth.openLoginModal('/plans'); // Request /plans after login
    }
  };


  return (
    <header className="sticky top-0 z-50 w-full border-b bg-black border-gray-800">
      <div className="container mx-auto px-4 flex h-14 items-center">
        <Link href="/" className="flex items-center group mr-auto">
           <Image
            src={auth.isLogoLoading ? 'https://placehold.co/30x30.png' : auth.logoSrc || 'https://placehold.co/30x30/777/ccc.png?text=MF'}
            alt="MediCare Finder Logo"
            width={30}
            height={30}
            className="mr-2 rounded-sm"
            data-ai-hint="company logo health" // data-ai-hint remains useful for initial placeholder or if generation fails
            unoptimized={!!auth.logoSrc && auth.logoSrc.startsWith('data:')} // Use unoptimized for data URIs
          />
           <span className="font-bold sm:inline-block text-white transition-colors group-hover:text-accent hover:drop-shadow-[0_0_8px_hsl(var(--accent))] text-xl">
              MediCare Finder
           </span>
        </Link>

        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={link.href === '/plans' ? handlePlansClick : undefined}
              className="transition-colors text-gray-300 hover:text-accent hover:drop-shadow-[0_0_8px_hsl(var(--accent))]"
            >
              {link.label}
            </Link>
          ))}
          {auth.user ? (
            <Button 
              onClick={auth.logout} 
              variant="outline"
              className="ml-6 bg-transparent border-destructive text-destructive hover:bg-destructive/10 hover:text-destructive rounded-md"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          ) : (
            <Dialog open={auth.isLoginModalOpen} onOpenChange={(isOpen) => {
              if (isOpen) auth.openLoginModal(); else auth.closeLoginModal();
            }}>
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
                        <FormField control={registerForm.control} name="username" render={({ field }) => ( <FormItem><FormLabel>Username</FormLabel><FormControl><Input placeholder="Choose a username" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" /></FormControl><FormMessage /></FormItem>)} />
                        <div className="grid grid-cols-2 gap-4">
                          <FormField control={registerForm.control} name="firstName" render={({ field }) => ( <FormItem><FormLabel>First Name</FormLabel><FormControl><Input placeholder="John" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" /></FormControl><FormMessage /></FormItem>)} />
                          <FormField control={registerForm.control} name="lastName" render={({ field }) => ( <FormItem><FormLabel>Last Name</FormLabel><FormControl><Input placeholder="Doe" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" /></FormControl><FormMessage /></FormItem>)} />
                        </div>
                        <FormField control={registerForm.control} name="email" render={({ field }) => ( <FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" placeholder="your@email.com" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" /></FormControl><FormMessage /></FormItem>)} />
                        <FormField control={registerForm.control} name="password" render={({ field }) => ( <FormItem><FormLabel>Password</FormLabel><FormControl><Input type="password" placeholder="Create a password" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" /></FormControl><FormMessage /></FormItem>)} />
                        <FormField control={registerForm.control} name="confirmPassword" render={({ field }) => ( <FormItem><FormLabel>Confirm Password</FormLabel><FormControl><Input type="password" placeholder="Confirm your password" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" /></FormControl><FormMessage /></FormItem>)} />
                        <div className="grid grid-cols-2 gap-4">
                          <FormField control={registerForm.control} name="age" render={({ field }) => ( <FormItem><FormLabel>Age</FormLabel><FormControl><Input type="number" placeholder="Your age" {...field} value={field.value ?? ''} onChange={e => field.onChange(e.target.valueAsNumber)} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" /></FormControl><FormMessage /></FormItem>)} />
                          <FormField control={registerForm.control} name="gender" render={({ field }) => ( <FormItem><FormLabel>Gender</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary"><SelectValue placeholder="Select gender" /></SelectTrigger></FormControl><SelectContent className="bg-gray-800 text-white border-gray-700"><SelectItem value="male">Male</SelectItem><SelectItem value="female">Female</SelectItem><SelectItem value="other">Other</SelectItem><SelectItem value="prefer_not_to_say">Prefer not to say</SelectItem></SelectContent></Select><FormMessage /></FormItem>)} />
                        </div>
                        <FormField control={registerForm.control} name="address" render={({ field }) => ( <FormItem><FormLabel>Address</FormLabel><FormControl><Input placeholder="123 Main St" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" /></FormControl><FormMessage /></FormItem>)} />
                        <div className="grid grid-cols-2 gap-4">
                          <FormField control={registerForm.control} name="city" render={({ field }) => ( <FormItem><FormLabel>City</FormLabel><FormControl><Input placeholder="Anytown" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" /></FormControl><FormMessage /></FormItem>)} />
                          <FormField control={registerForm.control} name="country" render={({ field }) => ( <FormItem><FormLabel>Country</FormLabel><FormControl><Input placeholder="Your Country" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" /></FormControl><FormMessage /></FormItem>)} />
                        </div>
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
          )}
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
                  <Link href="/" className="flex items-center group">
                     <Image
                        src={auth.isLogoLoading ? 'https://placehold.co/30x30.png' : auth.logoSrc || 'https://placehold.co/30x30/777/ccc.png?text=MF'}
                        alt="MediCare Finder Logo"
                        width={30}
                        height={30}
                        className="mr-2 rounded-sm"
                        data-ai-hint="company logo health"
                        unoptimized={!!auth.logoSrc && auth.logoSrc.startsWith('data:')}
                      />
                      <span className="font-bold text-white transition-colors group-hover:text-accent group-hover:drop-shadow-[0_0_8px_hsl(var(--accent))] text-xl">
                        MediCare Finder
                      </span>
                  </Link>
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col space-y-3 pl-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={link.href === '/plans' ? handlePlansClick : undefined}
                    className="text-lg transition-colors text-gray-300 hover:text-accent hover:drop-shadow-[0_0_8px_hsl(var(--accent))]"
                  >
                    {link.label}
                  </Link>
                ))}
                {auth.user ? (
                  <Button 
                    onClick={auth.logout} 
                    variant="outline"
                    className="mt-6 self-start bg-transparent border-destructive text-destructive hover:bg-destructive/10 hover:text-destructive rounded-md"
                  >
                     <LogOut className="mr-2 h-4 w-4" />
                    Logout
                  </Button>
                ) : (
                  <Dialog open={auth.isLoginModalOpen} onOpenChange={(isOpen) => {
                     if (isOpen) auth.openLoginModal(); else auth.closeLoginModal();
                  }}>
                    <DialogTrigger asChild>
                      <Button className="mt-6 self-start bg-gradient-to-r from-[hsl(var(--btn-gradient-start))] to-[hsl(var(--btn-gradient-end))] text-primary-foreground hover:from-[hsl(var(--btn-gradient-start-hover))] hover:to-[hsl(var(--btn-gradient-end-hover))] shadow-md hover:shadow-lg rounded-md">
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
                              <FormField control={loginForm.control} name="email" render={({ field }) => ( <FormItem><FormLabel>Email</FormLabel><FormControl><Input placeholder="your@email.com" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" /></FormControl><FormMessage /></FormItem>)} />
                              <FormField control={loginForm.control} name="password" render={({ field }) => ( <FormItem><FormLabel>Password</FormLabel><FormControl><Input type="password" placeholder="Your password" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" /></FormControl><FormMessage /></FormItem>)} />
                              <Button type="submit" className="w-full bg-gradient-to-r from-[hsl(var(--btn-gradient-start))] to-[hsl(var(--btn-gradient-end))] text-primary-foreground hover:from-[hsl(var(--btn-gradient-start-hover))] hover:to-[hsl(var(--btn-gradient-end-hover))] shadow-md hover:shadow-lg rounded-md" disabled={isLoginSubmitting}>
                                  {isLoginSubmitting ? "Signing In..." : "Sign In"}
                              </Button>
                              </form>
                          </Form>
                          </TabsContent>
                          <TabsContent value="register" className="pt-6">
                           <Form {...registerForm}>
                              <form onSubmit={registerForm.handleSubmit(onRegisterSubmit)} className="space-y-4">
                              <FormField control={registerForm.control} name="username" render={({ field }) => ( <FormItem><FormLabel>Username</FormLabel><FormControl><Input placeholder="Choose a username" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" /></FormControl><FormMessage /></FormItem>)} />
                              <div className="grid grid-cols-2 gap-4">
                                  <FormField control={registerForm.control} name="firstName" render={({ field }) => ( <FormItem><FormLabel>First Name</FormLabel><FormControl><Input placeholder="John" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" /></FormControl><FormMessage /></FormItem>)} />
                                  <FormField control={registerForm.control} name="lastName" render={({ field }) => ( <FormItem><FormLabel>Last Name</FormLabel><FormControl><Input placeholder="Doe" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" /></FormControl><FormMessage /></FormItem>)} />
                              </div>
                              <FormField control={registerForm.control} name="age" render={({ field }) => ( <FormItem><FormLabel>Age</FormLabel><FormControl><Input type="number" placeholder="Your age" {...field} onChange={e => field.onChange(parseInt(e.target.value,10) || undefined)} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" /></FormControl><FormMessage /></FormItem>)} />
                              <FormField control={registerForm.control} name="gender" render={({ field }) => ( <FormItem><FormLabel>Gender</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary"><SelectValue placeholder="Select gender" /></SelectTrigger></FormControl><SelectContent className="bg-gray-800 text-white border-gray-700"><SelectItem value="male" className="hover:bg-gray-700 focus:bg-gray-700">Male</SelectItem><SelectItem value="female" className="hover:bg-gray-700 focus:bg-gray-700">Female</SelectItem><SelectItem value="other" className="hover:bg-gray-700 focus:bg-gray-700">Other</SelectItem><SelectItem value="prefer_not_to_say" className="hover:bg-gray-700 focus:bg-gray-700">Prefer not to say</SelectItem></SelectContent></Select><FormMessage /></FormItem>)} />
                              <FormField control={registerForm.control} name="address" render={({ field }) => ( <FormItem><FormLabel>Address</FormLabel><FormControl><Input placeholder="123 Main St" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" /></FormControl><FormMessage /></FormItem>)} />
                              <FormField control={registerForm.control} name="city" render={({ field }) => ( <FormItem><FormLabel>City</FormLabel><FormControl><Input placeholder="Anytown" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" /></FormControl><FormMessage /></FormItem>)} />
                              <FormField control={registerForm.control} name="country" render={({ field }) => ( <FormItem><FormLabel>Country</FormLabel><FormControl><Input placeholder="Your Country" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-500 focus:ring-primary" /></FormControl><FormMessage /></FormItem>)} />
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
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
