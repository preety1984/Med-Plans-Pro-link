
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CheckCircle, Clock, ShieldCheck, DollarSign, Cloud, Target, Clock10, Users, HeartHandshake, UserCheck, Zap, ThumbsUp } from 'lucide-react';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section
        className="relative py-20 md:py-32 bg-cover bg-center"
        style={{ backgroundImage: "url('https://picsum.photos/1200/800?random=1')" }} // Changed background image
        data-ai-hint="medical healthcare background"
      >
         {/* Darker overlay for better text contrast */}
         <div className="absolute inset-0 bg-black/60 mix-blend-multiply"></div> {/* Increased overlay darkness */}
         {/* Gradient overlay */}
         <div className="absolute inset-0 bg-gradient-to-b from-primary/30 via-background/60 to-background/90 opacity-90"></div> {/* Adjusted gradient */}

        <div className="container mx-auto px-4 text-center relative z-10 ">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-foreground"> {/* Changed text to foreground (black in light mode) */}
             Your Health, Our Priority
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto"> {/* Kept text light gray for contrast against darker bg */}
            Comprehensive medical insurance solutions for you and your family. Protecting What Matters Most.
          </p>
          <div className="flex justify-center gap-4">
            <Button size="lg" asChild><Link href="/plans">Explore Plans</Link></Button>
            <Button size="lg" variant="outline" className="bg-white/10 text-white border-white/50 hover:bg-white/20" asChild><Link href="/contact">Contact Us</Link></Button>
          </div>
        </div>
      </section>

      {/* Protecting What Matters Most Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div>
             <Image
               src="https://picsum.photos/600/400?random=2" // Placeholder - random image
               alt="Family enjoying health and security"
               width={600}
               height={400}
               className="rounded-lg shadow-lg object-cover" // Added shadow-lg
               data-ai-hint="family health security happy"
             />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Protecting What Matters Most</h2>
            <p className="text-muted-foreground mb-6">
              We understand that your family's health and well-being are your top priorities. Our comprehensive insurance plans are designed to provide complete protection and peace of mind for you and your loved ones.
            </p>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Clock className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold">24/7 Medical Support</h3>
                  <p className="text-sm text-muted-foreground">Access to medical advice and support anytime you need it.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <ShieldCheck className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold">Comprehensive Family Coverage</h3>
                  <p className="text-sm text-muted-foreground">Plans designed to cover the unique needs of your entire family.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <DollarSign className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold">Flexible Payment Options</h3>
                  <p className="text-sm text-muted-foreground">Choose payment plans that fit your budget and lifestyle.</p>
                </div>
              </div>
            </div>
             <Button className="mt-8" asChild>
              <Link href="/plans">View Our Plans</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Empty section - previously held "Why Choose Us" */}
      <section className="py-16 md:py-24 bg-muted/40">
          {/* Content removed as requested */}
      </section>

       {/* Empty section - previously held "Ready to Secure Your Health?" */}
       <section className="py-16 md:py-24 text-center bg-background">
           {/* Content removed as requested */}
       </section>
    </>
  );
}
