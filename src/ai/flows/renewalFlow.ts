
'use server';
/**
 * @fileOverview Handles the submission of insurance plan renewal forms.
 *
 * - submitRenewal - Processes the renewal form, saves data to Firestore,
 *   generates a text-based confirmation, and triggers an email notification.
 * - RenewalFlowInput - The input type for the submitRenewal function.
 * - RenewalFlowOutput - The return type for the submitRenewal function.
 */

import { ai } from '@/ai/ai-instance';
import { z } from 'zod'; // Changed from 'genkit/zod'
import type { RenewalFormValues } from '@/schemas/renewalFormSchema';
import { renewalFormSchema } from '@/schemas/renewalFormSchema';
import { saveRenewalData } from '@/services/renewalService';
import { plans } from '@/lib/plansData';

// Define the input schema for the Genkit flow based on RenewalFormValues
const RenewalFlowInputSchema = renewalFormSchema;
export type RenewalFlowInput = RenewalFormValues; // This is correct as RenewalFormValues is already a Zod schema instance type

const RenewalFlowOutputSchema = z.object({
  success: z.boolean(),
  message: z.string().optional(),
  renewalId: z.string().optional(),
});
export type RenewalFlowOutput = z.infer<typeof RenewalFlowOutputSchema>;

export async function submitRenewal(input: RenewalFlowInput): Promise<RenewalFlowOutput> {
  return renewalProcessingFlow(input);
}

const renewalProcessingFlow = ai.defineFlow(
  {
    name: 'renewalProcessingFlow',
    inputSchema: RenewalFlowInputSchema,
    outputSchema: RenewalFlowOutputSchema,
  },
  async (data) => {
    // 1. Save data to Firestore
    const saveResult = await saveRenewalData(data);
    if (!saveResult.success || !saveResult.documentId) {
      return { success: false, message: saveResult.error || 'Failed to save renewal data.' };
    }

    // 2. Generate text-based "PDF" content
    const selectedPlan = plans.find(p => p.id === data.planSelection);
    const planTitle = selectedPlan ? selectedPlan.title : 'N/A';

    const textPdfContent = `
    MediCare Finder - Plan Renewal Confirmation
    ------------------------------------------
    Renewal ID: ${saveResult.documentId}
    Date: ${new Date().toLocaleDateString()}

    Full Name: ${data.fullName}
    Address: ${data.address}
    Email: ${data.email}
    Phone Number: ${data.phoneNumber}
    Selected Plan: ${planTitle}
    ------------------------------------------
    Thank you for renewing your plan with MediCare Finder.
    Your request has been processed. You will receive further communication shortly.
    `;

    // 3. Trigger email sending via API route
    // Ensure your domain is correct for production
    const emailApiUrl = process.env.NEXT_PUBLIC_APP_URL ? `${process.env.NEXT_PUBLIC_APP_URL}/api/send-renewal-email` : 'http://localhost:9002/api/send-renewal-email';
    
    try {
      const emailResponse = await fetch(emailApiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          recipientEmail: data.email,
          subject: `Your MediCare Finder Plan Renewal Confirmation - ID: ${saveResult.documentId}`,
          emailContent: textPdfContent,
        }),
      });

      if (!emailResponse.ok) {
        const errorBody = await emailResponse.text();
        console.error('Failed to send renewal email:', emailResponse.status, errorBody);
        // Proceed with success even if email fails, but log it.
        // Or, return a partial success message.
        return { 
          success: true, // Data saved, but email failed
          message: 'Renewal data saved, but confirmation email could not be sent. Document ID: ' + saveResult.documentId,
          renewalId: saveResult.documentId,
        };
      }
       const emailResult = await emailResponse.json();
       if (!emailResult.success) {
         console.error('Email API reported failure:', emailResult.error);
          return { 
            success: true, // Data saved, but email failed
            message: 'Renewal data saved, but confirmation email could not be sent. Document ID: ' + saveResult.documentId,
            renewalId: saveResult.documentId,
          };
       }

    } catch (apiError) {
      console.error('Error calling email API:', apiError);
       return { 
          success: true, // Data saved, but email failed
          message: 'Renewal data saved, but confirmation email could not be sent due to a network error. Document ID: ' + saveResult.documentId,
          renewalId: saveResult.documentId,
        };
    }

    return {
      success: true,
      message: 'Renewal request processed successfully. A confirmation email has been sent.',
      renewalId: saveResult.documentId,
    };
  }
);

