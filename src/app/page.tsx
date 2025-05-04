
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Clock, ShieldCheck, DollarSign } from 'lucide-react';

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-primary/80 via-primary to-teal-600 text-white">
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Your Health, Our Priority
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Comprehensive medical insurance solutions for you and your family.
          </p>
          <div className="flex justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/plans">Explore Plans</Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10" asChild>
               <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
        {/* Optional: Add a subtle background pattern or image */}
        <div className="absolute inset-0 bg-[url('/images/healthcare-pattern.svg')] opacity-10 mix-blend-overlay"></div>
      </section>

      {/* Protecting What Matters Most Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <Image
              src="https://picsum.photos/600/400" // Replace with a relevant image
              alt="Family enjoying health and security"
              width={600}
              height={400}
              className="rounded-lg shadow-lg object-cover w-full h-auto"
              data-ai-hint="family health security happy"
            />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Protecting What Matters Most</h2>
            <p className="text-muted-foreground mb-6 text-lg">
              We understand that your family's health and well-being are your top priorities. Our comprehensive insurance plans are designed to provide complete protection and peace of mind for you and your loved ones.
            </p>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-primary/10 p-2 rounded-full flex-shrink-0 mt-1">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">24/7 Medical Support</h3>
                  <p className="text-sm text-muted-foreground">Access to medical advice and support anytime you need it.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                 <div className="bg-primary/10 p-2 rounded-full flex-shrink-0 mt-1">
                    <ShieldCheck className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Comprehensive Family Coverage</h3>
                  <p className="text-sm text-muted-foreground">Plans designed to cover the unique needs of your entire family.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                 <div className="bg-primary/10 p-2 rounded-full flex-shrink-0 mt-1">
                    <DollarSign className="h-5 w-5 text-primary" />
                 </div>
                <div>
                  <h3 className="font-semibold text-lg">Flexible Payment Options</h3>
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

      {/* Placeholder for additional sections if needed */}
    </>
  );
}

// Optional: Create a simple SVG pattern file if desired
// You would need to create public/images/healthcare-pattern.svg
/* Example SVG content for public/images/healthcare-pattern.svg:
<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'>
  <defs>
    <linearGradient id='g' x1='0%' y1='0%' x2='100%' y2='100%'>
      <stop offset='0%' style='stop-color:currentColor;stop-opacity:0.1'/>
      <stop offset='100%' style='stop-color:currentColor;stop-opacity:0'/>
    </linearGradient>
  </defs>
  <rect width='100' height='100' fill='url(#g)'/>
  <path d='M0 50 L50 0 L100 50 L50 100 Z' fill='currentColor' opacity='0.05'/>
</svg>
*/

