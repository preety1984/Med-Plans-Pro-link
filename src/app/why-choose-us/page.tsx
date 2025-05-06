
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Cloud, Target, RefreshCcw, Users, Clock, Smile, Settings, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: Cloud,
    title: "Cloud-Based",
    description: "Access anytime, anywhere, on any device.",
  },
  {
    icon: Target,
    title: "Accurate",
    description: "Automated calculations reduce errors.",
  },
  {
    icon: RefreshCcw,
    title: "Always Updated",
    description: "Stay compliant with automatic updates.",
  },
  {
    icon: Users,
    title: "Self-Service",
    description: "Easy access for employees and managers.",
  },
  {
    icon: Clock,
    title: "Time-Saving",
    description: "Less paperwork, more efficiency.",
  },
  {
    icon: Smile,
    title: "User-Friendly",
    description: "Simple and intuitive design.",
  },
  {
    icon: Settings,
    title: "Flexible",
    description: "Plans that grow with your needs.",
  },
  {
    icon: ShieldCheck,
    title: "Peace of Mind",
    description: "Reliable coverage for you and your family.",
  },
];

// Renamed function to reflect the page's purpose
export default function WhyChooseUsPage() {
  return (
     <div className="bg-muted/20 min-h-[calc(100vh-var(--header-height)-var(--footer-height))] flex items-center" style={{'--header-height': '56px', '--footer-height': '180px'} as React.CSSProperties}> {/* Added light background and adjusted min-height */}
        <div className="container mx-auto px-4 py-16"> {/* Kept container for content centering */}
            <div className="text-center mb-12">
                 {/* Title updated to 'Why Choose Us' */}
                <h1 className="text-4xl md:text-5xl font-bold mb-4">Why Choose Us</h1>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                 MediCare Finder provides reliable, accessible, and user-friendly insurance solutions tailored to your needs. Discover the benefits of choosing us.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"> {/* Adjusted gap */}
                {features.map((feature, index) => (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300 ease-in-out bg-card flex flex-col h-full"> {/* Ensure card background contrast and full height */}
                    <CardHeader className="items-center"> {/* Center header content */}
                    <div className="mx-auto bg-primary/10 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                        <feature.icon className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow"> {/* Allow content to grow */}
                    <p className="text-muted-foreground">{feature.description}</p>
                    </CardContent>
                </Card>
                ))}
            </div>
        </div>
     </div>
  );
}
