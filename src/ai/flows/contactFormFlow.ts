'use server';
/**
 * @fileOverview Handles the submission of contact forms.
 *
 * - submitContactForm - Processes the contact form, saves data to Firestore.
 * - ContactFormFlowInput - The input type for the submitContactForm function.
 * - ContactFormFlowOutput - The return type for the submitContactForm function.
 */

import { ai } from '@/ai/ai-instance';
import { z } from 'zod';
import type { ContactFormValues } from '@/schemas/contactFormSchema';
import { contactFormSchema } from '@/schemas/contactFormSchema';
import { saveContactMessage } from '@/services/contactService';

// Define the input schema for the Genkit flow based on ContactFormValues
const ContactFormFlowInputSchema = contactFormSchema;
export type ContactFormFlowInput = ContactFormValues;

const ContactFormFlowOutputSchema = z.object({
  success: z.boolean(),
  message: z.string().optional(),
  submissionId: z.string().optional(),
});
export type ContactFormFlowOutput = z.infer<typeof ContactFormFlowOutputSchema>;

export async function submitContactForm(input: ContactFormFlowInput): Promise<ContactFormFlowOutput> {
  return contactFormProcessingFlow(input);
}

const contactFormProcessingFlow = ai.defineFlow(
  {
    name: 'contactFormProcessingFlow',
    inputSchema: ContactFormFlowInputSchema,
    outputSchema: ContactFormFlowOutputSchema,
  },
  async (data) => {
    const saveResult = await saveContactMessage(data);

    if (!saveResult.success || !saveResult.documentId) {
      return {
        success: false,
        message: saveResult.error || 'Failed to save contact message.',
      };
    }

    return {
      success: true,
      message: 'Your message has been received. We will get back to you shortly.',
      submissionId: saveResult.documentId,
    };
  }
);
