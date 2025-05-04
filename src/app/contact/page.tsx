'use client'; // Required for react-hook-form

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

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
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Phone, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  fullName: z.string().min(2, {
    message: "Full name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  phoneNumber: z.string().optional(),
  company: z.string().optional(),
  additionalInfo: z.string().min(10, {
    message: "Please provide at least 10 characters of information.",
  }).max(500, { message: "Message cannot exceed 500 characters."}),
});

export default function ContactPage() {
    const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phoneNumber: "",
      company: "",
      additionalInfo: "",
    },
  });

 function onSubmit(values: z.infer<typeof formSchema>) {
    // Simulate form submission
    console.log(values);
    toast({
      title: "Information Request Sent!",
      description: "Thank you for contacting us. We will get back to you shortly.",
      variant: "default", // Use accent color for success
    });
    form.reset(); // Reset form after successful submission
  }


  return (
    <div className="container mx-auto px-4 py-16">
       <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Have questions or need assistance? Reach out to us, and our team will be happy to help.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Contact Form */}
        <Card>
            <CardHeader>
                 <CardTitle>Send us a Message</CardTitle>
                 <CardDescription>Fill out the form below to request information.</CardDescription>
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
                            <Input placeholder="Your full name" {...field} />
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
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                            <Input type="email" placeholder="Your email address" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                         <FormField
                            control={form.control}
                            name="phoneNumber"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Phone Number (Optional)</FormLabel>
                                <FormControl>
                                    <Input type="tel" placeholder="Your phone number" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                            />
                        <FormField
                            control={form.control}
                            name="company"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Company (Optional)</FormLabel>
                                <FormControl>
                                    <Input placeholder="Your company name" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                         />
                    </div>
                    <FormField
                    control={form.control}
                    name="additionalInfo"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Additional Information</FormLabel>
                        <FormControl>
                            <Textarea
                            placeholder="Please let us know what specific information you require or any questions you have about our services..."
                            className="min-h-[120px]"
                            {...field}
                            />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <Button type="submit" className="w-full">Request Information</Button>
                </form>
                </Form>
            </CardContent>
        </Card>


        {/* Contact Information */}
        <div className="space-y-8">
             <Card>
                 <CardHeader>
                     <CardTitle>Contact Information</CardTitle>
                     <CardDescription>Get in touch with us directly through the channels below.</CardDescription>
                 </CardHeader>
                 <CardContent className="space-y-4">
                    <div className="flex items-center space-x-3">
                        <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                        <a href="mailto:support@medicare-finder.com" className="text-muted-foreground hover:text-foreground">support@medicare-finder.com</a>
                    </div>
                     <div className="flex items-center space-x-3">
                        <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                        <span className="text-muted-foreground">1-800-MEDICARE</span>
                    </div>
                     <div className="flex items-start space-x-3">
                        <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                        <span className="text-muted-foreground">Ave Dr Ferriere Trefles Rose Hill, Mauritius</span>
                    </div>
                 </CardContent>
             </Card>

              {/* Optional: Add a map embed here */}
               <Card>
                <CardHeader>
                  <CardTitle>Our Location</CardTitle>
                </CardHeader>
                <CardContent>
                  {/* Placeholder for map - Replace with actual map component */}
                  <div className="bg-muted rounded-md h-64 flex items-center justify-center text-muted-foreground">
                    Map Placeholder
                  </div>
                </CardContent>
              </Card>
        </div>
      </div>
    </div>
  );
}
