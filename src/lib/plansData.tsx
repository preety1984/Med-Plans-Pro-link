
import type React from 'react';

export interface Plan {
  id: string;
  title: string;
  description: string;
  features: string[];
  icon: React.ElementType<{ className?: string }>;
  learnMoreLink?: string; // Optional, as it might not be needed on the renewal form
}

// Re-using icon components from plans/page.tsx for consistency
// It would be better to move these icon components to a shared location too,
// but for now, this demonstrates sharing the plan data structure.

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

export const plans: Plan[] = [
  {
    id: 'individual-medical-health-insurance',
    title: 'Individual Medical Health Insurance',
    description: 'Personalized health plans designed for individuals, offering flexible coverage for diverse healthcare needs.',
    features: [
      'Tailored coverage options based on your personal health and lifestyle.',
      'Access to a wide range of healthcare providers and services.',
    ],
    icon: PersonEmojiIcon,
    learnMoreLink: '/renew/individual-medical-health-insurance'
  },
  {
    id: 'family-floater-health-insurance',
    title: 'Family Floater Health Insurance',
    description: 'Comprehensive coverage for the entire family under a single plan, ensuring everyone’s health is protected.',
    features: [
        'Single premium for all family members.',
        'Option to add new family members.',
    ],
    icon: FamilyEmojiIcon,
    learnMoreLink: '/renew/family-floater-health-insurance'
  },
  {
    id: 'corporate-health-insurance',
    title: 'Corporate Health Insurance',
    description: 'Group health plans for employees, offering benefits that enhance workforce well-being and productivity.',
    features: [
        'Customizable plans based on company size and needs.',
        'Wellness programs and health check-ups.',
    ],
    icon: OfficeBuildingEmojiIcon,
    learnMoreLink: '/renew/corporate-health-insurance'
  },
  {
    id: 'educators-health-insurance',
    title: 'Educators Health Insurance',
    description: 'Tailored to meet the needs of teachers and education staff, offering affordable health benefits.',
    features: [
      'Comprehensive Coverage – Includes preventive care, hospitalization, and specialist consultations.',
    ],
    icon: BooksEmojiIcon,
    learnMoreLink: '/renew/educators-health-insurance'
  },
  {
    id: 'prison-officers-health-insurance',
    title: 'Prison Officers Health Insurance',
    description: 'A specialized health plan for correctional facility staff, offering comprehensive care for high-risk environments.',
    features: [
      'Specialized Coverage – Addresses unique healthcare needs including injury care.',
      '24/7 Access to Care – Healthcare whenever needed, including urgent care.',
    ],
    icon: ShieldEmojiIcon,
    learnMoreLink: '/renew/prison-officers-health-insurance'
  },
  {
    id: 'firefighters-health-insurance',
    title: 'Firefighters Health Insurance',
    description: 'Custom health plans for firefighters, addressing the unique risks they face in their demanding jobs.',
    features: [
      'Comprehensive Coverage – Includes routine care and specialized treatments.',
      'Emergency Medical Assistance – Full coverage for emergency medical care.',
    ],
    icon: FireEmojiIcon,
    learnMoreLink: '/renew/firefighters-health-insurance'
  },
];
