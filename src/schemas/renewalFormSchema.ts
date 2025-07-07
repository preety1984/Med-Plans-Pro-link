
import { z } from "zod";
import { plans } from '@/lib/plansData.tsx';

const planIds = plans.map(plan => plan.id) as [string, ...string[]];

export const renewalFormSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters."),
  address: z.string().min(5, "Address must be at least 5 characters."),
  email: z.string().email("Please enter a valid email address."),
  phoneNumber: z.string().min(10, "Phone number must be at least 10 digits.").regex(/^\+?[1-9]\d{1,14}$/, "Please enter a valid phone number."),
  planSelection: z.enum(planIds, { errorMap: () => ({ message: "Please select a valid plan." }) }),
});


export type RenewalFormValues = z.infer<typeof renewalFormSchema>;
