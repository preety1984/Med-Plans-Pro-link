
import { z } from "zod";
import { plans } from "@/lib/plansData.tsx"; // Assuming this contains the plan IDs

// Data for family categories - typically this might come from a shared constants file or API
// For now, mirroring what's in health-renewal/page.tsx for consistency
const monthlyPremiumFamilyDataForSchema = [
  { category: "Main Member", option1: "Rs 1,875", option2: "Rs 2,625" },
  { category: "Main Member + 1 Dependent", option1: "Rs 2,625", option2: "Rs 3,675" },
  { category: "Main Member + 2 Dependents", option1: "Rs 3,000", option2: "Rs 4,200" },
  { category: "Main Member + 3 Dependents", option1: "Rs 3,750", option2: "Rs 5,250" },
  { category: "Main Member + 4 Dependents", option1: "Rs 4,031", option2: "Rs 5,644" },
  { category: "Main Member + 5 Dependents", option1: "Rs 4,125", option2: "Rs 5,775" },
];
const familyCategoryValues = monthlyPremiumFamilyDataForSchema.map(p => p.category) as [string, ...string[]];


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
  
  // Individual Membership Fields
  individualPlanOption: z.enum(["option1", "option2"]).optional(),
  catastropheLevel2Selected: z.boolean().optional().default(false),
  catastropheLevel3Selected: z.boolean().optional().default(false),

  // Family Scheme Fields
  familyDependentCategory: z.enum(familyCategoryValues).optional(),
  familyPlanPackage: z.enum(["none", "option1", "option2"]).optional().default("none"),
});

export type RenewalFormValues = z.infer<typeof renewalFormSchema>;
