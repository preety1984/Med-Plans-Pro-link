
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, User, GraduationCap, ShieldAlert, Flame } from 'lucide-react'; // Corrected icons

const plans = [
  {
    title: 'Individual Medical Health Insurance',
    description: 'Personalized health plans designed for individuals, offering flexible coverage for diverse healthcare needs.',
    features: [
      'Tailored coverage options based on your personal health and lifestyle.',
      'Access to a wide range of healthcare providers and services.',
    ],
    icon: User,
    learnMoreLink: '#', // Replace with actual link
  },
  {
    title: 'Educators Health Insurance',
    description: 'Tailored to meet the needs of teachers and education staff, offering affordable health benefits to help them access the best care.',
    features: [
      'Comprehensive Coverage – Includes preventive care, hospitalization, and specialist consultations.',
    ],
    icon: GraduationCap,
    learnMoreLink: '#', // Replace with actual link
  },
  {
    title: 'Prison Officers Health Insurance',
    description: 'A specialized health plan for correctional facility staff, offering comprehensive care for high-risk environments.',
    features: [
      'Specialized Coverage – Addresses unique healthcare needs including injury care.',
      '24/7 Access to Care – Healthcare whenever needed, including urgent care.',
    ],
    icon: ShieldAlert, // Changed from Lock to ShieldAlert for better relevance
    learnMoreLink: '#', // Replace with actual link
  },
  {
    title: 'Firefighters Health Insurance',
    description: 'Custom health plans for firefighters, addressing the unique risks they face in their demanding jobs.',
    features: [
      'Comprehensive Coverage – Includes routine care and specialized treatments.',
      'Emergency Medical Assistance – Full coverage for emergency medical care.',
    ],
    icon: Flame, // Changed from FireExtinguisher to Flame
    learnMoreLink: '#', // Replace with actual link
  },
];

export default function PlansPage() {
  return (
    <div className="bg-muted/20"> {/* Added light background */}
        <div className="container mx-auto px-4 py-16"> {/* Kept container for content centering */}
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">Medical Insurance Plans</h1>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                MediCare Finder offers comprehensive coverage for specialized insurance needs, providing tailored health plans for various professions.
                </p>
            </div>

            <div className="mb-12 max-w-lg mx-auto"> {/* Increased bottom margin */}
                <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                    type="search"
                    placeholder="Search plans or providers..."
                    className="pl-10"
                />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8"> {/* Simplified grid layout */}
                {plans.map((plan, index) => (
                <Card key={index} className="flex flex-col h-full hover:shadow-lg transition-shadow duration-300 ease-in-out bg-card"> {/* Ensure card background contrast */}
                    <CardHeader className="flex flex-row items-start gap-4 space-y-0">
                        <div className="bg-primary/10 p-3 rounded-full">
                            <plan.icon className="h-6 w-6 text-primary" />
                        </div>
                        <div className="flex-1">
                            <CardTitle>{plan.title}</CardTitle>
                            <CardDescription>{plan.description}</CardDescription>
                        </div>
                    </CardHeader>
                    <CardContent className="flex-grow">
                        <h4 className="font-semibold mb-2 text-sm">Key Features:</h4>
                        <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                            {plan.features.map((feature, featureIndex) => (
                            <li key={featureIndex}>{feature}</li>
                            ))}
                        </ul>
                    </CardContent>
                    <CardFooter>
                    <Button variant="outline" className="w-full" asChild>
                        <Link href={plan.learnMoreLink}>Learn More</Link>
                    </Button>
                    </CardFooter>
                </Card>
                ))}
            </div>
        </div>
    </div>
  );
}
