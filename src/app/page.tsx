
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Image from 'next/image'; // Added import
import { ShieldCheck, Clock, DollarSign, Users, CheckSquare } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import React, { useEffect, useRef } from 'react';

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const planShowcaseItems = [
  { title: "Individual Medical Health Insurance", hint: "person health", imgSrc: "https://placehold.co/600x400.png" },
  { title: "Family Floater Health Insurance", hint: "family outdoors", imgSrc: "https://placehold.co/600x400.png" },
  { title: "Corporate Health Insurance", hint: "office building", imgSrc: "https://placehold.co/600x400.png" },
  { title: "Educators Health Insurance", hint: "teacher classroom", imgSrc: "https://placehold.co/600x400.png" },
  { title: "Prison Officers Health Insurance", hint: "security guard", imgSrc: "https://placehold.co/600x400.png" },
  { title: "Firefighters Health Insurance", hint: "firefighter action", imgSrc: "https://placehold.co/600x400.png" },
];


export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const protectionSectionRef = useRef<HTMLElement>(null);
  const protectionHeadingRef = useRef<HTMLDivElement>(null);
  const protectionFeaturesCardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const plansSectionRef = useRef<HTMLElement>(null);
  const plansHeadingRef = useRef<HTMLDivElement>(null);
  const planShowcaseCardsRef = useRef<(HTMLDivElement | null)[]>([]); // New ref for plan showcase cards
  const plansButtonRef = useRef<HTMLDivElement>(null);


  const whyChooseUsSectionRef = useRef<HTMLElement>(null);
  const whyChooseUsHeadingRef = useRef<HTMLDivElement>(null);
  const whyChooseUsCardsRef = useRef<(HTMLDivElement | null)[]>([]);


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

      // Animations for "Why Choose Us" section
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

      // Animations for "Medical Insurance Plans" section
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

      // Animations for plan showcase cards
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
              trigger: plansButtonRef.current, // Ensure this triggers after the showcase cards
              start: "top 95%", // Adjust as needed
              toggleActions: "play none none none",
            }
          }
        );
      }

    }
  }, []);

  const protectionFeatures = [
    {
      icon: <Clock className="h-7 w-7 text-primary" />,
      title: "24/7 Medical Support",
      description: "Access medical advice and support anytime you need it.",
    },
    {
      icon: <Users className="h-7 w-7 text-primary" />,
      title: "Comprehensive Family Coverage",
      description: "Plans designed for the unique needs of your entire family.",
    },
    {
      icon: <DollarSign className="h-7 w-7 text-primary" />,
      title: "Flexible Payment Options",
      description: "Choose payment plans that fit your budget and lifestyle.",
    },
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
             <Button size="lg" asChild className="bg-gradient-to-r from-[hsl(var(--btn-gradient-start))] to-[hsl(var(--btn-gradient-end))] text-primary-foreground hover:from-[hsl(var(--btn-gradient-start-hover))] hover:to-[hsl(var(--btn-gradient-end-hover))] shadow-md hover:shadow-lg rounded-md">
                 <Link href="/plans">Explore Plans</Link>
             </Button>
             <Button size="lg" variant="outline" className="ml-4 bg-transparent border-white text-white hover:bg-white/10 rounded-md" asChild>
                <Link href="/contact">Contact Us</Link>
             </Button>
          </div>
        </div>
      </section>

      {/* Protecting What Matters Most Section */}
      <section ref={protectionSectionRef} className="py-16 md:py-24 bg-slate-50 dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <div ref={protectionHeadingRef} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 opacity-0">
              Protecting What Matters Most
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto opacity-0">
              We understand that your family's health and well-being are your top priorities. Our comprehensive insurance plans are designed to provide complete protection and peace of mind for you and your loved ones.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 text-left md:text-center">
            {protectionFeatures.map((feature, index) => (
              <div 
                key={index} 
                ref={el => protectionFeaturesCardsRef.current[index] = el} 
                className="flex flex-col items-center p-6 bg-card rounded-lg shadow-lg hover:shadow-primary/20 transition-shadow opacity-0"
              >
                <div className="p-3 bg-primary/10 rounded-full mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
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
            {planShowcaseItems.map((item, index) => (
              <div 
                key={item.title} 
                ref={el => planShowcaseCardsRef.current[index] = el}
                className="bg-gray-800 rounded-lg shadow-xl overflow-hidden transform transition-all duration-300 hover:scale-105 opacity-0"
              >
                <Image
                  src={item.imgSrc}
                  alt={item.title}
                  width={600}
                  height={400}
                  className="w-full h-48 object-cover"
                  data-ai-hint={item.hint}
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-primary mb-2">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>

          <div ref={plansButtonRef} className="opacity-0">
            <Button size="lg" asChild className="bg-gradient-to-r from-[hsl(var(--btn-gradient-start))] to-[hsl(var(--btn-gradient-end))] text-primary-foreground hover:from-[hsl(var(--btn-gradient-start-hover))] hover:to-[hsl(var(--btn-gradient-end-hover))] shadow-md hover:shadow-lg rounded-md">
              <Link href="/plans">View All Insurance Plans</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section ref={whyChooseUsSectionRef} className="py-16 md:py-24 bg-slate-50 dark:bg-slate-900">
        <div className="container mx-auto px-4">
          <div ref={whyChooseUsHeadingRef} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 opacity-0">Why Choose Us</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto opacity-0">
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
                className="text-center bg-card text-card-foreground flex flex-col h-full border-border rounded-lg transition-all duration-300 ease-in-out hover:shadow-primary/20 hover:scale-105 hover:bg-accent/10 opacity-0"
              >
                <CardHeader className="items-center pt-6 pb-4">
                  <div className="text-4xl mb-3 text-primary" aria-hidden="true">{feature.icon}</div>
                  <CardTitle className="text-xl font-bold text-foreground">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow px-6 pb-6">
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
