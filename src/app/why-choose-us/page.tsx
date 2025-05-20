
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const featuresData = [
  {
    icon: "☁️",
    title: "Cloud-Based",
    description: "Access your plan anytime, anywhere, on any device.",
  },
  {
    icon: "📊",
    title: "Accurate",
    description: "Automated systems ensure precise calculations and fewer errors.",
  },
  {
    icon: "🔄",
    title: "Always Updated",
    description: "Stay compliant with real-time automatic updates.",
  },
  {
    icon: "👥",
    title: "Self-Service",
    description: "Empower employees and managers with easy, direct access.",
  },
  {
    icon: "⏱️",
    title: "Time-Saving",
    description: "Minimize paperwork—maximize efficiency.",
  },
  {
    icon: "🖥️",
    title: "User-Friendly",
    description: "Intuitive and easy-to-use interface for all users.",
  },
  {
    icon: "🔄", // Note: Duplicate icon, ensure this is intended or pick a different one for "Flexible"
    title: "Flexible",
    description: "Insurance plans that adapt and grow with your changing needs.",
  },
  {
    icon: "🛡️",
    title: "Peace of Mind",
    description: "Trusted, reliable coverage for you and your loved ones.",
  },
];

export default function WhyChooseUsPage() {
  return (
     <section
        className="bg-black text-white min-h-[calc(100vh-var(--header-height)-var(--footer-height))] flex items-center"
        style={{'--header-height': '56px', '--footer-height': '180px'} as React.CSSProperties}
        aria-labelledby="why-choose-us-heading"
      >
        <div className="container mx-auto px-4 py-16">
            <div className="text-center mb-12">
                <h1 id="why-choose-us-heading" className="text-4xl md:text-5xl font-bold mb-4">Why Choose Us</h1>
                <p className="text-lg text-gray-300 max-w-3xl mx-auto">
                 MediCare Finder provides reliable, accessible, and user-friendly insurance solutions
                 <br />
                 tailored to your needs. Discover the benefits of choosing us.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                {featuresData.map((feature, index) => (
                <Card
                    key={index}
                    className="text-center bg-gray-800 text-white flex flex-col h-full border-gray-700 rounded-lg transition-all duration-300 ease-in-out hover:shadow-primary/50 hover:scale-105 hover:bg-gray-700"
                >
                    <CardHeader className="items-center pt-6 pb-4">
                    <div className="text-4xl mb-3" aria-hidden="true">{feature.icon}</div>
                    <CardTitle className="text-xl font-bold">{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow px-6 pb-6">
                    <p className="text-gray-400">{feature.description}</p>
                    </CardContent>
                </Card>
                ))}
            </div>
        </div>
     </section>
  );
}
