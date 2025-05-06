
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
      variant: "default",
    });
    form.reset(); // Reset form after successful submission
  }


  return (
    <div className="bg-black text-white min-h-[calc(100vh-var(--header-height)-var(--footer-height))]" style={{'--header-height': '56px', '--footer-height': '180px'} as React.CSSProperties}>
        <div className="container mx-auto px-4 py-16">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
                <p className="text-lg text-gray-300 max-w-3xl mx-auto"> {/* Adjusted text color */}
                Have questions or need assistance? Reach out to us, and our team will be happy to help.
                </p>
            </div>

            <div className="flex justify-center">
                <Card className="w-full max-w-2xl bg-gray-900 border-gray-700 text-white"> {/* Adjusted card style */}
                    <CardHeader>
                        <CardTitle>Send us a Message</CardTitle>
                        <CardDescription className="text-gray-400">Fill out the form below to request information.</CardDescription> {/* Adjusted description color */}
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
                                    <Input placeholder="Your full name" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-400 focus:ring-primary" /> {/* Adjusted input style */}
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
                                    <Input type="email" placeholder="Your email address" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-400 focus:ring-primary" /> {/* Adjusted input style */}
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
                                            <Input type="tel" placeholder="Your phone number" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-400 focus:ring-primary" /> {/* Adjusted input style */}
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
                                            <Input placeholder="Your company name" {...field} className="bg-gray-800 border-gray-700 placeholder-gray-400 focus:ring-primary" /> {/* Adjusted input style */}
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
                                    className="min-h-[120px] bg-gray-800 border-gray-700 placeholder-gray-400 focus:ring-primary" /* Adjusted textarea style */
                                    {...field}
                                    />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                            />
                            <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Request Information</Button> {/* Ensured button contrast */}
                        </form>
                        </Form>
                    </CardContent>
                </Card>
            </div>
        </div>
    </div>
  );
}
