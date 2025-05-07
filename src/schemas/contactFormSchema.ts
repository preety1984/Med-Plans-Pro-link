'use server';

import { z } from "zod";

export const contactFormSchema = z.object({
  fullName: z.string().min(2, {
    message: "Full name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  phoneNumber: z.string().optional(),
  company: z.string().optional(),
  additionalInfo: z.string().min(10, {
    message: "Please provide at least 10 characters of information.",
  }).max(500, { message: "Message cannot exceed 500 characters."}),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
