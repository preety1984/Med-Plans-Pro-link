import { z } from "zod";
import { plans } from '@/lib/plansData.tsx';

// Data for family categories
const monthlyPremiumFamilyDataForSchema = [
  { category: "Main Member", option1: "Rs 1,875", option2: "Rs 2,625" },
  // Other family categories removed as per previous request
];
const familyCategoryValues = monthlyPremiumFamilyDataForSchema.map(p => p.category) as [string, ...string[]];

const planIds = plans.map(plan => plan.id) as [string, ...string[]];

// For Prison Officer schema parts
export const prisonOfficerPlanOptionValues = ["Option 1", "Option 2", "Option 3"] as const;
export const prisonOfficerCatastropheCoverValues = ["None", "Level 1", "Level 2", "Level 3", "Level 4"] as const;

// For Educator schema parts
export const educatorCategoryValues = [
  "Educator Only",
  "Educator + 1 Dependent",
  "Educator + 2 Dependents",
  "Educator + 3 Dependents",
  "Educator + 4 Dependents",
  "Educator + 5 Dependents"
] as const;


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
  planSelection: z.enum(planIds, { // Ensure planSelection is an enum of valid plan IDs
    errorMap: () => ({ message: "Please select a valid plan." }),
  }),
  premiumSummaryType: z.enum(["individual", "family", "prison_officer", "educators"]).optional(),
  
  // Individual Membership Fields
  individualPlanOption: z.enum(["option1", "option2"]).optional(),
  catastropheLevel2Selected: z.boolean().optional().default(false),
  catastropheLevel3Selected: z.boolean().optional().default(false),

  // Family Scheme Fields
  familyDependentCategory: z.enum(familyCategoryValues).optional(), // Ensure this enum is correctly populated
  familyPlanPackage: z.enum(["none", "option1", "option2"]).optional().default("none"),

  // Prison Officer Fields
  prisonOfficerMainMemberCount: z.coerce.number().int().min(0).optional().default(0),
  prisonOfficerAdultDependantCount: z.coerce.number().int().min(0).optional().default(0),
  prisonOfficerChildDependantCount: z.coerce.number().int().min(0).optional().default(0),
  prisonOfficerSeniorMemberCount: z.coerce.number().int().min(0).optional().default(0),
  prisonOfficerPlanOption: z.enum(prisonOfficerPlanOptionValues).optional(),
  prisonOfficerCatastropheCover: z.enum(prisonOfficerCatastropheCoverValues).optional().default("None"),

  // Educators Scheme Fields
  educatorCategory: z.enum(educatorCategoryValues).optional(),
  educatorPlanPackage: z.enum(["none", "option1", "option2"]).optional().default("none"),
  
}).refine(data => {
  if (data.premiumSummaryType === "prison_officer" && data.prisonOfficerPlanOption) {
    return (data.prisonOfficerMainMemberCount ?? 0) > 0 ||
           (data.prisonOfficerAdultDependantCount ?? 0) > 0 ||
           (data.prisonOfficerChildDependantCount ?? 0) > 0 ||
           (data.prisonOfficerSeniorMemberCount ?? 0) > 0;
  }
  return true;
}, {
  message: "At least one member count must be greater than 0 if a Prison Officer plan option is selected.",
  path: ["prisonOfficerMainMemberCount"], // Path to show error, can be adjusted
});


export type RenewalFormValues = z.infer<typeof renewalFormSchema>;
