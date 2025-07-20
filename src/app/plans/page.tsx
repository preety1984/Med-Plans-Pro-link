
'use client';

import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { plans, type Plan } from '@/lib/plansData.tsx';
import type React from 'react';
import { useState, useMemo, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast'; 

export default function PlansPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  
  const filteredPlans = useMemo(() => {
    if (!searchQuery) {
      return plans;
    }
    return plans.filter(plan =>
      plan.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      plan.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (plan.features && plan.features.some(feature => feature.toLowerCase().includes(searchQuery.toLowerCase())))
    );
  }, [searchQuery]);

  const handleLearnMoreClick = (e: React.MouseEvent<HTMLAnchorElement>, plan: Plan) => {
    if (!user) {
      e.preventDefault();
      toast({
        title: "Authentication Required",
        description: "Please log in to view the table of benefits.",
        variant: "destructive",
      });
      router.push('/login');
    }
  };

  return (
    <>
      <section
          className="bg-black text-white min-h-[calc(100vh-var(--header-height)-var(--footer-height))] py-16"
          style={{'--header-height': '56px', '--footer-height': '180px'} as React.CSSProperties}
          aria-labelledby="plans-page-heading"
        >
          <div className="container mx-auto px-4">
              <div className="text-center mb-12">
                  <h1 id="plans-page-heading" className="text-4xl md:text-5xl font-bold mb-4">Medical Insurance Plans</h1>
                  <p className="text-lg text-gray-300 max-w-3xl mx-auto">
                  MediCare Finder offers comprehensive coverage for specialized insurance needs. <br />
                  Discover tailored health plans for various professions.
                  </p>
              </div>

              <div className="mb-12 w-full max-w-lg mx-auto">
                  <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input
                      type="search"
                      placeholder="Search plans by name, description, or feature..."
                      className="pl-10 bg-gray-800 border-gray-700 placeholder-gray-400 text-white focus:ring-primary w-full"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      aria-label="Search insurance plans"
                  />
                  </div>
              </div>

              {filteredPlans.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                      {filteredPlans.map((plan) => (
                      <Card key={plan.id} className="flex flex-col h-full hover:shadow-primary/50 transition-all duration-300 ease-in-out bg-gray-900 border-gray-700 text-white rounded-lg overflow-hidden hover:scale-102">
                          <CardHeader className="flex flex-row items-start gap-4 space-y-0 p-6">
                              <div className="bg-primary/20 p-3 rounded-full">
                                  <plan.icon className="h-7 w-7 text-primary" aria-label={`${plan.title} icon`} />
                              </div>
                              <div className="flex-1">
                                  <CardTitle className="text-xl font-semibold mb-1">{plan.title}</CardTitle>
                                  <CardDescription className="text-gray-400 text-sm">{plan.description}</CardDescription>
                              </div>
                          </CardHeader>
                          <CardContent className="flex-grow p-6">
                              <h4 className="font-semibold mb-2 text-sm text-gray-200">Key Features:</h4>
                              {plan.features && plan.features.length > 0 ? (
                                <ul className="list-disc list-inside space-y-1 text-sm text-gray-400">
                                  {plan.features.map((feature, featureIndex) => (
                                  <li key={featureIndex}>{feature}</li>
                                  ))}
                                </ul>
                               ) : (
                                <p className="text-sm text-gray-500">No specific features listed for this plan.</p>
                               )}
                          </CardContent>
                          <CardFooter>
                            <Button 
                              className="w-full" 
                              asChild
                            >
                              <Link href={plan.learnMoreLink || '#'} onClick={(e) => handleLearnMoreClick(e, plan)}>Table of Benefits</Link>
                            </Button>
                          </CardFooter>
                      </Card>
                      ))}
                  </div>
              ) : (
                  <div className="text-center text-gray-400 text-lg py-12">
                      No plans found matching your search criteria.
                  </div>
              )}
          </div>
      </section>
    </>
  );
}
