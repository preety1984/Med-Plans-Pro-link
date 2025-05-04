import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CheckCircle, Clock, ShieldCheck, DollarSign, Cloud, Target, Clock10, Users, HeartHandshake, UserCheck, Zap, ThumbsUp } from 'lucide-react';

const whyChooseUsFeatures = [
  { icon: Cloud, title: 'Cloud-Based', description: 'Access anytime, anywhere, on any device.' },
  { icon: Target, title: 'Accurate', description: 'Automated calculations reduce errors.' },
  { icon: Clock10, title: 'Always Updated', description: 'Stay compliant with automatic updates.' },
  { icon: UserCheck, title: 'Self-Service', description: 'Easy access for employees and managers.' },
  { icon: Zap, title: 'Time-Saving', description: 'Less paperwork, more efficiency.' },
  { icon: ThumbsUp, title: 'User-Friendly', description: 'Simple and intuitive design.' },
  { icon: Users, title: 'Flexible', description: 'Plans that grow with your needs.' },
  { icon: HeartHandshake, title: 'Peace of Mind', description: 'Reliable coverage for you and your family.' },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-b from-primary/10 via-background to-background">
         <div className="absolute inset-0 opacity-10">
           {/* Optional: Add subtle background pattern or texture */}
         </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-primary-foreground mix-blend-multiply">Your Health, Our Priority</h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Comprehensive medical insurance solutions for you and your family. Protecting What Matters Most.
          </p>
          <div className="flex justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="/plans">Explore Plans</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Protecting What Matters Most Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div>
             <Image
               src="https://picsum.photos/600/400"
               alt="Family enjoying time outdoors"
               width={600}
               height={400}
               className="rounded-lg shadow-md"
               data-ai-hint="happy family health"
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

      {/* Why Choose Us Section */}
      <section id="why-choose-us" className="py-16 md:py-24 bg-muted/40">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Us</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              MediCare Finder provides reliable, accessible, and user-friendly insurance solutions tailored to your needs.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUsFeatures.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="flex justify-center mb-4">
                    <feature.icon className="h-10 w-10 text-primary" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>


       {/* Call to Action Section */}
       <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Secure Your Health?</h2>
          <p className="text-lg md:text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Get started with MediCare Finder today. Explore our plans or contact us for personalized assistance.
          </p>
          <div className="flex justify-center gap-4">
             <Button size="lg" variant="secondary" asChild>
                <Link href="/plans">See Insurance Plans</Link>
             </Button>
             <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10" asChild>
                <Link href="/contact">Request Information</Link>
             </Button>
          </div>
        </div>
      </section>
    </>
  );
}
