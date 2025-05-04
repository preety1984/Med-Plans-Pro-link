
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CheckCircle, Clock, ShieldCheck, DollarSign, Cloud, Target, Clock10, Users, HeartHandshake, UserCheck, Zap, ThumbsUp, Smartphone, Calculator, RefreshCw, UserCog, Timer, Smile, Sliders, Shield } from 'lucide-react';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section
        className="relative py-20 md:py-32 bg-cover bg-center"
        style={{ backgroundImage: "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSS0Fm5R_q7jW1V8f9y5Z3k0N1B5Z2Y9Z3Q&s')" }} // Placeholder image
        data-ai-hint="medical healthcare background vibrant"
      >
         {/* Darker overlay for better text contrast */}
         <div className="absolute inset-0 bg-black/50 mix-blend-multiply"></div>
         {/* Gradient overlay */}
         <div className="absolute inset-0 bg-gradient-to-b from-primary/20 via-background/50 to-background/80 opacity-80"></div>

        <div className="container mx-auto px-4 text-center relative z-10 ">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-white"> {/* Changed text to white for contrast */}
             Your Health, Our Priority
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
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
               className="rounded-lg shadow-md object-cover" // Added shadow-md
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

      {/* Why Choose Us Section */}
      <section className="py-16 md:py-24 bg-muted/40">
         <div className="container mx-auto px-4">
            <div className="text-center mb-12">
               <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Us</h2>
               {/* Optional: Add back the intro paragraph if needed */}
               {/* <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                 MediCare Finder provides reliable, accessible, and user-friendly insurance solutions tailored to your needs.
               </p> */}
            </div>
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
               {[
                 { icon: Smartphone, title: 'Cloud-Based', description: 'Access anytime, anywhere, on any device.' },
                 { icon: Calculator, title: 'Accurate', description: 'Automated calculations reduce errors.' },
                 { icon: RefreshCw, title: 'Always Updated', description: 'Stay compliant with automatic updates.' },
                 { icon: UserCog, title: 'Self-Service', description: 'Easy access for employees and managers.' },
                 { icon: Timer, title: 'Time-Saving', description: 'Less paperwork, more efficiency.' },
                 { icon: Smile, title: 'User-Friendly', description: 'Simple and intuitive design.' },
                 { icon: Sliders, title: 'Flexible', description: 'Plans that grow with your needs.' },
                 { icon: Shield, title: 'Peace of Mind', description: 'Reliable coverage for you and your family.' },
               ].map((feature, index) => (
                 <div key={index} className="text-center p-6 bg-background rounded-lg shadow-sm hover:shadow-md transition-shadow">
                   <div className="flex justify-center mb-4">
                     <div className="bg-primary/10 p-3 rounded-full">
                       <feature.icon className="h-8 w-8 text-primary" />
                     </div>
                   </div>
                   <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                   <p className="text-muted-foreground text-sm">{feature.description}</p>
                 </div>
               ))}
             </div>
          </div>
      </section>

       {/* Empty section - previously held "Ready to Secure Your Health?" */}
       <section className="py-16 md:py-24 text-center bg-background">
           {/* Content removed as requested */}
       </section>
    </>
  );
}
