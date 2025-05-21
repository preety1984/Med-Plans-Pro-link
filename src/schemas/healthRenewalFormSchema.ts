
import { z } from "zod";

// Regex for policy number format: P/000000/00/0000/000000 or 112202000000
const policyNumberRegex = /^(P\/\d{6}\/\d{2}\/\d{4}\/\d{6}|\d{12})$/;

// Regex for dd/mm/yyyy date format.
// This regex checks format but not date validity (e.g., 31/02/2023).
// For actual date validation, a date library or more complex logic would be needed.
const dobRegex = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/(19|20)\d{2}$/;

export const healthRenewalFormSchema = z.object({
  policyNumber: z.string().min(1, { message: "Policy number is required."}).regex(policyNumberRegex, {
    message: "Invalid policy format. Expected P/XXXXXX/XX/XXXX/XXXXXX or 12 digits.",
  }),
  dateOfBirth: z.string().min(1, { message: "Date of birth is required."}).regex(dobRegex, {
    message: "Date of birth must be in dd/mm/yyyy format.",
  }),
  mobileNumber: z.string().min(10, {
    message: "Mobile number must be at least 10 digits.",
  }).regex(/^[+]?[0-9]{10,15}$/, { message: "Please enter a valid mobile number." }),
});

export type HealthRenewalFormValues = z.infer<typeof healthRenewalFormSchema>;
