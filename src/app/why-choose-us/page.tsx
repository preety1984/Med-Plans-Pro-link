
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Cloud, BarChart, RefreshCcw, Users, Clock, Monitor, Settings, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: Cloud,
    title: "Cloud-Based",
    description: "Access your plan anytime, anywhere, on any device.",
  },
  {
    icon: BarChart,
    title: "Accurate",
    description: "Automated systems ensure precise calculations and fewer errors.",
  },
  {
    icon: RefreshCcw,
    title: "Always Updated",
    description: "Stay compliant with real-time automatic updates.",
  },
  {
    icon: Users,
    title: "Self-Service",
    description: "Empower employees and managers with easy, direct access.",
  },
  {
    icon: Clock,
    title: "Time-Saving",
    description: "Minimize paperwork—maximize efficiency.",
  },
  {
    icon: Monitor,
    title: "User-Friendly",
    description: "Intuitive and easy-to-use interface for all users.",
  },
  {
    icon: Settings,
    title: "Flexible",
    description: "Insurance plans that adapt and grow with your changing needs.",
  },
  {
    icon: ShieldCheck,
    title: "Peace of Mind",
    description: "Trusted, reliable coverage for you and your loved ones.",
  },
];

export default function WhyChooseUsPage() {
  return (
     <div className="bg-black text-white min-h-[calc(100vh-var(--header-height)-var(--footer-height))] flex items-center" style={{'--header-height': '56px', '--footer-height': '180px'} as React.CSSProperties}>
        <div className="container mx-auto px-4 py-16">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">Why Choose Us</h1>
                <p className="text-lg text-gray-300 max-w-3xl mx-auto">
                 MediCare Finder provides reliable, accessible, and user-friendly insurance solutions tailored to your needs. Discover the benefits of choosing us.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                {features.map((feature, index) => (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300 ease-in-out bg-gray-800 text-white flex flex-col h-full border-gray-700">
                    <CardHeader className="items-center">
                    <div className="mx-auto bg-primary/20 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                        <feature.icon className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow">
                    <p className="text-gray-400">{feature.description}</p>
                    </CardContent>
                </Card>
                ))}
            </div>
        </div>
     </div>
  );
}

