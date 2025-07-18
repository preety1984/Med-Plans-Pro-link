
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
            <section className="mb-16 p-8 bg-gray-900 border border-gray-700 rounded-lg">
                <h2 className="text-3xl font-bold text-primary mb-4 text-center">🏥 Health Insurance Claim Process – Medicare Finder</h2>
                <p className="text-gray-300 mb-6 text-center">
                    At Medicare Finder, we are committed to making your health insurance claim process as seamless and stress-free as possible. Our experienced claim settlement team is dedicated to ensuring that every claim is handled promptly, transparently, and with utmost care.
                </p>

                <div className="space-y-6">
                    <div>
                        <h3 className="text-xl font-semibold text-accent mb-3">📝 Key Steps in the Claim Process:</h3>
                        <ol className="list-decimal list-inside space-y-2 text-gray-400">
                            <li><strong>Notify Us:</strong> In the case of hospitalization or planned treatment, inform us as early as possible or within the time limits specified in your policy. You can reach our 24/7 support line for immediate assistance.</li>
                            <li><strong>Complete the Claim Form:</strong> Accurately fill out the claim form. Forms are available on our website or at any Medicare Finder branch office.</li>
                            <li><strong>Submit Required Documents:</strong> Provide supporting documents such as medical reports, bills, prescriptions, and any other necessary paperwork. Ensure all are signed and stamped by the attending physician.</li>
                            <li><strong>Claim Evaluation:</strong> Once we receive your documents, our team will review them according to your policy's terms and conditions.</li>
                            <li><strong>Claim Settlement:</strong> For cashless claims, we settle directly with the hospital. For reimbursements, the eligible amount will be transferred to your account after deductibles or co-payments.</li>
                            <li><strong>Track Claim Status:</strong> Monitor your claim’s progress via the Medicare Finder Customer Portal or by calling our helpline. We keep you updated at every step.</li>
                        </ol>
                    </div>

                    <div>
                        <h3 className="text-xl font-semibold text-accent mb-3">⭐ Additional Benefits with Medicare Finder:</h3>
                        <ul className="list-disc list-inside space-y-2 text-gray-400">
                            <li>Cashless Treatment at over 14,000+ network hospitals</li>
                            <li>User-friendly Customer Portal for policy management and claim tracking</li>
                            <li>24/7 Helpline Support for emergencies or queries</li>
                            <li>Quick Claim Settlement to ensure timely financial relief</li>
                            <li>Skilled Claim Team ensuring transparent and accurate processing</li>
                            <li>Multiple Submission Channels: Portal, mobile app, branch, or mail</li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-xl font-semibold text-accent mb-3">🤝 We're Here for You</h3>
                        <p className="text-gray-400">
                            Health concerns can be overwhelming. That’s why Medicare Finder goes the extra mile to ensure your claim experience is smooth and supportive. For help at any point, don’t hesitate to reach out to our customer support.
                        </p>
                    </div>
                </div>
            </section>
            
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
