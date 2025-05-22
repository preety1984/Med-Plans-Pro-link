
import FamilyPremiumCalculator from "@/components/FamilyPremiumCalculator";
import type React from 'react';

export default function FamilyPremiumCalculatorPage() {
  return (
    <div className="bg-black text-white min-h-[calc(100vh-var(--header-height)-var(--footer-height))] py-16 flex items-center justify-center" style={{'--header-height': '56px', '--footer-height': '180px'} as React.CSSProperties}>
      <div className="container mx-auto px-4 max-w-4xl">
        <FamilyPremiumCalculator />
      </div>
    </div>
  );
}
