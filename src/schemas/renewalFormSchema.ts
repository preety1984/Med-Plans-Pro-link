
import { z } from "zod";
import { plans } from "@/lib/plansData.tsx";

const planIds = plans.map(plan => plan.id);

export const renewalFormSchema = z.object({
  fullName: z.string().min(2, {
    message: "Full name must be at least 2 characters.",
  }),
  address: z.string().min(5, {
    message: "Address must be at least 5 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  phoneNumber: z.string().min(10, {
    message: "Phone number must be at least 10 digits.",
  }).regex(/^\+?[1-9]\d{1,14}$/, { message: "Please enter a valid phone number."}),
  planSelection: z.string().refine(value => planIds.includes(value), {
    message: "Please select a valid plan.",
  }),
  premiumSummaryType: z.enum(["individual", "family"]).optional(),
  individualPlanOption: z.enum(["option1", "option2"]).optional(),
  catastropheLevel2Selected: z.boolean().optional(),
  catastropheLevel3Selected: z.boolean().optional(),
});

export type RenewalFormValues = z.infer<typeof renewalFormSchema>;
