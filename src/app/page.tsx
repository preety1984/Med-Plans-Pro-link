
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import React, { useEffect, useRef, useState } from 'react';
import { generatePlanImage, type GeneratePlanImageInput } from '@/ai/flows/generate-plan-image-flow';

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const initialPlanShowcaseItems = [
  { title: "Individual Medical Health Insurance", src: "https://placehold.co/300x200.png", hint: "person medical symbol" },
  { title: "Family Floater Health Insurance", src: "https://placehold.co/300x200.png", hint: "family health shield" },
  { title: "Corporate Health Insurance", src: "https://placehold.co/300x200.png", hint: "corporate professionals health" },
  { title: "Educators Health Insurance", src: "https://placehold.co/300x200.png", hint: "teacher classroom health" },
  { title: "Prison Officers Health Insurance", src: "https://placehold.co/300x200.png", hint: "officer badge health" },
  { title: "Firefighters Health Insurance", src: "https://placehold.co/300x200.png", hint: "firefighter first aid" },
];

const whyChooseUsFeaturesData = [
    { icon: "☁️", title: "Cloud-Based", description: "Access your plan anytime, anywhere, on any device." },
    { icon: "📊", title: "Accurate", description: "Automated systems ensure precise calculations and fewer errors." },
    { icon: "🔄", title: "Always Updated", description: "Stay compliant with real-time automatic updates." },
    { icon: "👥", title: "Self-Service", description: "Empower employees and managers with easy, direct access." },
    { icon: "⏱️", title: "Time-Saving", description: "Minimize paperwork—maximize efficiency." },
    { icon: "🖥️", title: "User-Friendly", description: "Intuitive and easy-to-use interface for all users." },
    { icon: "🤸", title: "Flexible", description: "Insurance plans that adapt and grow with your changing needs." },
    { icon: "🛡️", title: "Peace of Mind", description: "Trusted, reliable coverage for you and your loved ones." },
  ];


export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const protectionSectionRef = useRef<HTMLElement>(null);
  const protectionHeadingRef = useRef<HTMLDivElement>(null);
  const protectionFeaturesCardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const plansSectionRef = useRef<HTMLElement>(null);
  const plansHeadingRef = useRef<HTMLDivElement>(null);
  const planShowcaseCardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const plansButtonRef = useRef<HTMLDivElement>(null);


  const whyChooseUsSectionRef = useRef<HTMLElement>(null);
  const whyChooseUsHeadingRef = useRef<HTMLDivElement>(null);
  const whyChooseUsCardsRef = useRef<(HTMLDivElement | null)[]>([]);

  const [planImages, setPlanImages] = useState<Record<string, string>>({});
  // Removed planShowcaseItems from state, as initialPlanShowcaseItems is static for this purpose.

  useEffect(() => {
    if (typeof window !== "undefined") {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      if (heroRef.current && heroContentRef.current) {
        tl.fromTo(heroRef.current, { opacity: 0 }, { opacity: 1, duration: 1 })
          .fromTo(heroContentRef.current.children,
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.3, duration: 0.8 }, "-=0.5");
      }

      if (protectionSectionRef.current && protectionHeadingRef.current) {
        gsap.fromTo(protectionHeadingRef.current.children,
          { y: 50, opacity: 0 },
          {
            y: 0, opacity: 1, stagger: 0.2, duration: 0.8,
            scrollTrigger: {
              trigger: protectionSectionRef.current,
              start: "top 80%",
            }
          }
        );
      }
      
      protectionFeaturesCardsRef.current.forEach((el, index) => {
        if (el) {
          gsap.fromTo(el,
            { y: 50, opacity: 0 },
            {
              y: 0, opacity: 1, duration: 0.7, delay: index * 0.15,
              scrollTrigger: {
                trigger: el,
                start: "top 90%",
                toggleActions: "play none none none",
              }
            }
          );
        }
      });

      if (whyChooseUsSectionRef.current && whyChooseUsHeadingRef.current) {
        gsap.fromTo(whyChooseUsHeadingRef.current.children,
          { y: 50, opacity: 0 },
          {
            y: 0, opacity: 1, stagger: 0.2, duration: 0.8,
            scrollTrigger: {
              trigger: whyChooseUsSectionRef.current,
              start: "top 80%",
              toggleActions: "play none none none",
            }
          }
        );
      }

      whyChooseUsCardsRef.current.forEach((el, index) => {
        if (el) {
          gsap.fromTo(el,
            { y: 50, opacity: 0 },
            {
              y: 0, opacity: 1, duration: 0.7, delay: index * 0.1, 
              scrollTrigger: {
                trigger: el,
                start: "top 90%",
                toggleActions: "play none none none",
              }
            }
          );
        }
      });

      if (plansSectionRef.current && plansHeadingRef.current) {
        gsap.fromTo(plansHeadingRef.current.children,
          { y: 50, opacity: 0 },
          {
            y: 0, opacity: 1, stagger: 0.2, duration: 0.8,
            scrollTrigger: {
              trigger: plansSectionRef.current,
              start: "top 80%",
              toggleActions: "play none none none",
            }
          }
        );
      }

      planShowcaseCardsRef.current.forEach((el, index) => {
        if (el) {
          gsap.fromTo(el,
            { y: 50, opacity: 0 },
            {
              y: 0, opacity: 1, duration: 0.6, delay: index * 0.1,
              scrollTrigger: {
                trigger: el,
                start: "top 90%",
                toggleActions: "play none none none",
              }
            }
          );
        }
      });

      if (plansButtonRef.current) {
        gsap.fromTo(plansButtonRef.current,
          { y: 50, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.8,
            scrollTrigger: {
              trigger: plansButtonRef.current, 
              start: "top 95%", 
              toggleActions: "play none none none",
            }
          }
        );
      }

      // AI Image Generation for plan cards
      initialPlanShowcaseItems.forEach(async (item) => {
        if (item.src.startsWith('https://placehold.co') && !planImages[item.title]) {
          try {
            const input: GeneratePlanImageInput = { planTitle: item.title, planHint: item.hint };
            const result = await generatePlanImage(input);
            if (result.imageDataUri) {
              setPlanImages(prevImages => ({
                ...prevImages,
                [item.title]: result.imageDataUri,
              }));
            } else if (result.error) {
              console.error(`Image generation failed for ${item.title}: ${result.error}`);
              // Placeholder remains, error logged on client
            }
          } catch (error) {
            // This catch block handles errors if generatePlanImage itself throws
            // (which it shouldn't with the new implementation, but good for robustness)
            console.error(`Error calling generatePlanImage for ${item.title}:`, error);
          }
        }
      });
    }
  // Removed planImages from dependency array to prevent re-triggering image generation upon state update.
  // Generation is one-shot per placeholder.
  }, []); 

  const protectionFeatures = [
    {
      icon: <span role="img" aria-label="Medical Support" className="text-2xl text-primary">🩺</span>,
      title: "24/7 Medical Support",
      description: "Access medical advice and support anytime you need it.",
    },
    {
      icon: <span role="img" aria-label="Family Coverage" className="text-2xl text-primary">👨‍👩‍👧‍👦</span>,
      title: "Comprehensive Family Coverage",
      description: "Plans designed for the unique needs of your entire family.",
    },
    {
      icon: <span role="img" aria-label="Flexible Payment" className="text-2xl text-primary">💳</span>,
      title: "Flexible Payment Options",
      description: "Choose payment plans that fit your budget and lifestyle.",
    },
  ];


  return (
    <>
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative py-20 md:py-32 bg-cover bg-center text-white"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?q=80&w=1920&auto=format&fit=crop')" }}
        data-ai-hint="healthcare abstract background"
      >
        <div className="absolute inset-0 bg-black/60 z-0"></div>
        <div ref={heroContentRef} className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-white opacity-0">
            Your Health, Our Priority
          </h1>
          <p className="text-lg md:text-xl text-gray-100 mb-8 max-w-3xl mx-auto opacity-0">
            Comprehensive medical insurance solutions for you and your family.
          </p>
          <div className="mt-10 opacity-0">
             <Button size="lg" asChild>
                 <Link href="/plans">Explore Plans</Link>
             </Button>
             <Button size="lg" variant="outline" className="ml-4 bg-transparent border-white text-white hover:bg-white/10 rounded-md" asChild>
                <Link href="/contact">Contact Us</Link>
             </Button>
          </div>
        </div>
      </section>

      {/* Protecting What Matters Most Section */}
      <section ref={protectionSectionRef} className="py-16 md:py-24 bg-black text-white">
        <div className="container mx-auto px-4">
          <div ref={protectionHeadingRef} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 opacity-0">
              Protecting What Matters Most
            </h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto opacity-0">
              We understand that your family's health and well-being are your top priorities. Our comprehensive insurance plans are designed to provide complete protection and peace of mind for you and your loved ones.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 text-left md:text-center">
            {protectionFeatures.map((feature, index) => (
              <div 
                key={index} 
                ref={el => protectionFeaturesCardsRef.current[index] = el} 
                className="flex flex-col items-center p-6 bg-gray-900 rounded-lg shadow-lg hover:shadow-primary/20 transition-shadow opacity-0"
              >
                <div className="p-3 bg-primary/10 rounded-full mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Medical Insurance Plans Section */}
      <section ref={plansSectionRef} className="py-16 md:py-24 bg-black text-white">
        <div className="container mx-auto px-4 text-center">
          <div ref={plansHeadingRef} className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 opacity-0">Medical Insurance Plans</h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto opacity-0">
              MediCare Finder offers comprehensive coverage for specialized insurance needs.
              <br />
              Discover tailored health plans for various professions.
            </p>
          </div>

          {/* Plan Showcase Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {initialPlanShowcaseItems.map((item, index) => (
              <div 
                key={item.title} 
                ref={el => planShowcaseCardsRef.current[index] = el}
                className="bg-gray-800 rounded-lg shadow-xl overflow-hidden transform transition-all duration-300 hover:scale-105 opacity-0 flex flex-col"
              >
                <div className="relative w-full h-48">
                  <Image
                    src={planImages[item.title] || item.src}
                    alt={item.title}
                    layout="fill"
                    objectFit="cover"
                    className="rounded-t-lg"
                    data-ai-hint={item.hint} 
                    unoptimized={!!planImages[item.title]} 
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>

          <div ref={plansButtonRef} className="opacity-0">
            <Button size="lg" asChild>
              <Link href="/plans">View All Insurance Plans</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section ref={whyChooseUsSectionRef} className="py-16 md:py-24 bg-black text-white">
        <div className="container mx-auto px-4">
          <div ref={whyChooseUsHeadingRef} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 opacity-0">Why Choose Us</h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto opacity-0">
              MediCare Finder provides reliable, accessible, and user-friendly insurance solutions
              <br />
              tailored to your needs. Discover the benefits of choosing us.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {whyChooseUsFeaturesData.map((feature, index) => (
              <Card
                key={index}
                ref={el => whyChooseUsCardsRef.current[index] = el}
                className="text-center bg-gray-900 border-gray-700 text-white flex flex-col h-full rounded-lg transition-all duration-300 ease-in-out hover:shadow-primary/20 hover:scale-105 hover:bg-gray-700 opacity-0"
              >
                <CardHeader className="items-center pt-6 pb-4">
                  <div className="text-4xl mb-3 text-primary" aria-hidden="true">{feature.icon}</div>
                  <CardTitle className="text-xl font-bold text-white">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow px-6 pb-6">
                  <p className="text-gray-400">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

