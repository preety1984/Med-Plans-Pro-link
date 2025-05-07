
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Image from 'next/image';


export default function HomePage() {
  return (
    <>
      {/* Hero Section with Background Image */}
      <section
        className="relative py-20 md:py-32 bg-cover bg-center text-white"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?q=80&w=1920&auto=format&fit=crop')" }}
        data-ai-hint="healthcare abstract background"
      >
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black/60 z-0"></div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-white">
            Your Health, Our Priority
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-3xl mx-auto">
            Comprehensive medical insurance solutions for you and your family.
          </p>

          {/* Protection Section */}
          <div className="mt-16 bg-white/10 backdrop-blur-sm p-8 md:p-12 rounded-lg max-w-5xl mx-auto text-left text-gray-100">
             <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center text-white">
                Protecting What Matters Most
             </h2>
             <p className="text-muted-foreground mb-8 text-center max-w-3xl mx-auto text-gray-100">
                 We understand that your family's health and well-being are your top priorities. Our comprehensive insurance plans are designed to provide complete protection and peace of mind for you and your loved ones.
            </p>
            <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
                <div className="flex flex-col items-center md:items-start space-y-3">
                  <div className="bg-primary/20 p-3 rounded-full inline-flex mb-2 text-3xl">
                    <span role="img" aria-label="Stethoscope emoji">🩺</span>
                  </div>
                  <h3 className="font-semibold text-xl text-white">24/7 Medical Support</h3>
                  <p className="text-sm text-gray-300">Access medical advice and support anytime you need it.</p>
                </div>
                <div className="flex flex-col items-center md:items-start space-y-3">
                  <div className="bg-primary/20 p-3 rounded-full inline-flex mb-2 text-3xl">
                    <span role="img" aria-label="Family emoji">👨‍👩‍👧‍👦</span>
                  </div>
                  <h3 className="font-semibold text-xl text-white">Comprehensive Family Coverage</h3>
                  <p className="text-sm text-gray-300">Plans designed for the unique needs of your entire family.</p>
                </div>
                <div className="flex flex-col items-center md:items-start space-y-3">
                  <div className="bg-primary/20 p-3 rounded-full inline-flex mb-2 text-3xl">
                    <span role="img" aria-label="Credit card emoji">💳</span>
                  </div>
                  <h3 className="font-semibold text-xl text-white">Flexible Payment Options</h3>
                  <p className="text-sm text-gray-300">Choose payment plans that fit your budget and lifestyle.</p>
                </div>
            </div>
            <div className="flex justify-center mt-10 gap-4">
                 <Button size="lg" asChild>
                     <Link href="/plans">Explore Plans</Link>
                 </Button>
                 <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10" asChild>
                    <Link href="/contact">Contact Us</Link>
                 </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

