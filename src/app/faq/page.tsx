
'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type React from 'react';

const faqData = [
    {
        question: "What is health insurance and why is it important?",
        answer: "Health insurance is a contract that requires an insurer to pay some or all of a person's healthcare costs in exchange for a premium. It's crucial for financial protection against unexpected, high medical costs, ensuring you can access necessary care without facing a significant financial burden."
    },
    {
        question: "How do I choose the right health insurance plan?",
        answer: "Choosing the right plan depends on your individual or family needs. Consider factors like your budget, how often you visit a doctor, prescription drug needs, and whether you want to keep your current doctors. Our 'Plans' page provides detailed comparisons to help you decide."
    },
    {
        question: "What is the difference between Inpatient and Outpatient cover?",
        answer: "Inpatient cover applies when you are admitted to a hospital for treatment and stay overnight. Outpatient cover applies to medical care that does not require a hospital stay, such as doctor's visits, lab tests, and minor procedures."
    },
    {
        question: "Can I add my family members to my plan?",
        answer: "Yes, our 'Family Floater Health Insurance' plan is designed to cover your entire family under a single policy. You can typically add your spouse, children, and sometimes dependent parents, subject to the plan's terms."
    },
    {
        question: "How do I file a claim?",
        answer: "To file a claim, you usually need to submit a claim form along with medical bills and other required documents to us. The process can vary based on whether it is a cashless claim at a network hospital or a reimbursement claim. Please contact our support team for detailed assistance."
    },
    {
        question: "Is there a waiting period for certain treatments?",
        answer: "Yes, most health insurance policies have waiting periods for pre-existing conditions and certain specific treatments like maternity benefits or specific surgeries. The duration varies by plan, so it's important to review the policy documents carefully."
    },
];

export default function FAQPage() {
  return (
    <div className="bg-black text-white min-h-[calc(100vh-var(--header-height)-var(--footer-height))] py-16" style={{'--header-height': '56px', '--footer-height': '180px'} as React.CSSProperties}>
        <div className="container mx-auto px-4 max-w-4xl">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold mb-4 text-primary">Frequently Asked Questions</h1>
                <p className="text-lg text-gray-300">
                    Find answers to common questions about our health insurance plans.
                </p>
            </div>

            <Accordion type="single" collapsible className="w-full">
                {faqData.map((item, index) => (
                    <AccordionItem key={index} value={`item-${index}`} className="bg-gray-900 border-gray-700 rounded-lg mb-4 px-6">
                        <AccordionTrigger className="text-lg text-left font-semibold text-white hover:no-underline">
                            {item.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-gray-400 pt-2 pb-4">
                            {item.answer}
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </div>
    </div>
  );
}
