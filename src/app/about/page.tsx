
import Image from 'next/image';
import type React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Users, Target, Handshake } from 'lucide-react';

const teamMembers = [
  { name: 'John Carter', role: 'CEO & Founder', image: 'https://placehold.co/100x100.png', hint: 'male professional ceo' },
  { name: 'Sophie Moore', role: 'Chief Medical Officer', image: 'https://placehold.co/100x100.png', hint: 'female doctor professional' },
  { name: 'Chris Lee', role: 'Head of Technology', image: 'https://placehold.co/100x100.png', hint: 'male developer technology' },
];

const values = [
    {
        icon: <Users className="h-10 w-10 text-primary" />,
        title: "Customer-Centric",
        description: "We are committed to understanding and meeting the needs of our clients, ensuring their peace of mind and satisfaction."
    },
    {
        icon: <Handshake className="h-10 w-10 text-primary" />,
        title: "Integrity & Trust",
        description: "We operate with the highest standards of honesty and transparency, building lasting relationships based on trust."
    },
    {
        icon: <Target className="h-10 w-10 text-primary" />,
        title: "Excellence",
        description: "We strive for excellence in every aspect of our business, from the plans we offer to the support we provide."
    }
]

export default function AboutUsPage() {
  return (
    <div className="bg-black text-white min-h-[calc(100vh-var(--header-height)-var(--footer-height))]" style={{'--header-height': '56px', '--footer-height': '180px'} as React.CSSProperties}>
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-cover bg-center text-white" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1576091160550-2173dba9996a?q=80&w=1920&auto=format&fit=crop')" }} data-ai-hint="medical team background">
        <div className="absolute inset-0 bg-black/70 z-0"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">About MediCare Finder</h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto">
            Dedicated to providing accessible, reliable, and comprehensive health insurance solutions for everyone.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16 md:py-24">
        {/* Our Mission Section */}
        <section className="text-center max-w-4xl mx-auto mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">Our Mission</h2>
            <p className="text-lg text-gray-300 leading-relaxed">
            Our mission is to simplify health insurance, making it easy for individuals, families, and organizations to find the perfect coverage. We believe that everyone deserves peace of mind when it comes to their health, and we are committed to being a trusted partner on their wellness journey.
            </p>
        </section>

        {/* Our Values Section */}
        <section className="mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-primary mb-12">Our Core Values</h2>
            <div className="grid md:grid-cols-3 gap-8 text-center">
                {values.map((value, index) => (
                    <div key={index} className="flex flex-col items-center p-6 bg-gray-900 rounded-lg shadow-lg hover:shadow-primary/20 transition-shadow">
                        <div className="p-4 bg-primary/10 rounded-full mb-5">
                            {value.icon}
                        </div>
                        <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                        <p className="text-gray-400">{value.description}</p>
                    </div>
                ))}
            </div>
        </section>


        {/* Meet the Team Section */}
        <section>
          <h2 className="text-3xl md:text-4xl font-bold text-center text-primary mb-12">Meet the Team</h2>
          <div className="flex flex-wrap justify-center gap-8">
            {teamMembers.map((member) => (
              <Card key={member.name} className="w-full max-w-sm bg-gray-900 border-gray-700 text-center transform transition-transform hover:scale-105">
                <CardContent className="pt-6">
                  <Avatar className="w-24 h-24 mx-auto mb-4 border-4 border-primary/50">
                    <AvatarImage src={member.image} alt={member.name} data-ai-hint={member.hint} />
                    <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <h3 className="text-xl font-bold text-white">{member.name}</h3>
                  <p className="text-primary font-medium">{member.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
