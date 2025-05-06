
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import type React from 'react';

// Define a type for the plan structure, especially for the icon
interface Plan {
  title: string;
  description: string;
  features: string[];
  icon: React.ElementType<{ className?: string }>; // Use ElementType for broader component compatibility
  learnMoreLink: string;
}

const FireEmojiIcon = ({ className }: { className?: string }) => (
  <span role="img" aria-label="Fire emoji" className={className}>
    🔥
  </span>
);

const ShieldEmojiIcon = ({ className }: { className?: string }) => (
    <span role="img" aria-label="Shield emoji" className={className}>
      🛡️
    </span>
);

const BooksEmojiIcon = ({ className }: { className?: string }) => (
    <span role="img" aria-label="Books emoji" className={className}>
      📚
    </span>
);

const OfficeBuildingEmojiIcon = ({ className }: { className?: string }) => (
    <span role="img" aria-label="Office building emoji" className={className}>
      🏢
    </span>
);

const FamilyEmojiIcon = ({ className }: { className?: string }) => (
    <span role="img" aria-label="Family emoji" className={className}>
      👪
    </span>
);

const PersonEmojiIcon = ({ className }: { className?: string }) => (
    <span role="img" aria-label="Person silhouette emoji" className={className}>
      👤
    </span>
);


const plans: Plan[] = [
  {
    title: 'Individual Medical Health Insurance',
    description: 'Personalized health plans designed for individuals, offering flexible coverage for diverse healthcare needs.',
    features: [
      'Tailored coverage options based on your personal health and lifestyle.',
      'Access to a wide range of healthcare providers and services.',
    ],
    icon: PersonEmojiIcon,
    learnMoreLink: '#',
  },
  {
    title: 'Family Floater Health Insurance',
    description: 'Comprehensive coverage for the entire family under a single plan, ensuring everyone’s health is protected.',
    features: [
        'Single premium for all family members.',
        'Option to add new family members.',
    ],
    icon: FamilyEmojiIcon,
    learnMoreLink: '#',
  },
  {
    title: 'Corporate Health Insurance',
    description: 'Group health plans for employees, offering benefits that enhance workforce well-being and productivity.',
    features: [
        'Customizable plans based on company size and needs.',
        'Wellness programs and health check-ups.',
    ],
    icon: OfficeBuildingEmojiIcon,
    learnMoreLink: '#',
  },
  {
    title: 'Educators Health Insurance',
    description: 'Tailored to meet the needs of teachers and education staff, offering affordable health benefits.',
    features: [
      'Comprehensive Coverage – Includes preventive care, hospitalization, and specialist consultations.',
    ],
    icon: BooksEmojiIcon,
    learnMoreLink: '#',
  },
  {
    title: 'Prison Officers Health Insurance',
    description: 'A specialized health plan for correctional facility staff, offering comprehensive care for high-risk environments.',
    features: [
      'Specialized Coverage – Addresses unique healthcare needs including injury care.',
      '24/7 Access to Care – Healthcare whenever needed, including urgent care.',
    ],
    icon: ShieldEmojiIcon,
    learnMoreLink: '#',
  },
  {
    title: 'Firefighters Health Insurance',
    description: 'Custom health plans for firefighters, addressing the unique risks they face in their demanding jobs.',
    features: [
      'Comprehensive Coverage – Includes routine care and specialized treatments.',
      'Emergency Medical Assistance – Full coverage for emergency medical care.',
    ],
    icon: FireEmojiIcon, 
    learnMoreLink: '#',
  },
];

export default function PlansPage() {
  return (
    <div className="bg-black text-white min-h-[calc(100vh-var(--header-height)-var(--footer-height))] py-16" style={{'--header-height': '56px', '--footer-height': '180px'} as React.CSSProperties}>
        <div className="container mx-auto px-4">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">Medical Insurance Plans</h1>
                <p className="text-lg text-gray-300 max-w-3xl mx-auto">
                MediCare Finder offers comprehensive coverage for specialized insurance needs, providing tailored health plans for various professions.
                </p>
            </div>

            <div className="mb-12 max-w-lg mx-auto">
                <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                    type="search"
                    placeholder="Search plans or providers..."
                    className="pl-10 bg-gray-800 border-gray-700 placeholder-gray-400 text-white focus:ring-primary"
                />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {plans.map((plan, index) => (
                <Card key={index} className="flex flex-col h-full hover:shadow-primary/50 transition-shadow duration-300 ease-in-out bg-gray-900 border-gray-700 text-white rounded-lg overflow-hidden">
                    <CardHeader className="flex flex-row items-start gap-4 space-y-0 p-6">
                        <div className="bg-primary/20 p-3 rounded-full">
                            <plan.icon className="h-7 w-7 text-primary" />
                        </div>
                        <div className="flex-1">
                            <CardTitle className="text-xl mb-1">{plan.title}</CardTitle>
                            <CardDescription className="text-gray-400 text-sm">{plan.description}</CardDescription>
                        </div>
                    </CardHeader>
                    <CardContent className="flex-grow p-6">
                        <h4 className="font-semibold mb-2 text-sm text-gray-200">Key Features:</h4>
                        <ul className="list-disc list-inside space-y-1 text-sm text-gray-400">
                            {plan.features.map((feature, featureIndex) => (
                            <li key={featureIndex}>{feature}</li>
                            ))}
                        </ul>
                    </CardContent>
                    <CardFooter className="p-6 bg-gray-800/50">
                    <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors duration-300" asChild>
                        <Link href={plan.learnMoreLink}>Renew Now</Link>
                    </Button>
                    </CardFooter>
                </Card>
                ))}
            </div>
        </div>
    </div>
  );
}
