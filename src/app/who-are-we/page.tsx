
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

export default function WhoAreWePage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Who Are We</h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          MediCare Finder provides reliable, accessible, and user-friendly insurance solutions tailored to your needs.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((feature, index) => (
          <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-200">
            <CardHeader>
              <div className="mx-auto bg-primary/10 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                <feature.icon className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-xl">{feature.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{feature.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
