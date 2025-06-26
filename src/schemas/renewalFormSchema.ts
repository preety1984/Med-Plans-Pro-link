
import { z } from "zod";
import { plans } from '@/lib/plansData.tsx';

// Data for family categories
const monthlyPremiumFamilyDataForSchema = [
  { category: "Main Member", option1: "Rs 1,875", option2: "Rs 2,625" },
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

// For Firefighter schema parts
export const firefighterFamilyCategoryValues = [
  "Family Only",
  "Family + 1 Dependent",
  "Family + 2 Dependents",
  "Family + 3 Dependents",
  "Family + 4 Dependents",
  "Family + 5 Dependents"
] as const;


export const renewalFormSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters."),
  address: z.string().min(5, "Address must be at least 5 characters."),
  email: z.string().email("Please enter a valid email address."),
  phoneNumber: z.string().min(10, "Phone number must be at least 10 digits.").regex(/^\+?[1-9]\d{1,14}$/, "Please enter a valid phone number."),
  planSelection: z.enum(planIds, { errorMap: () => ({ message: "Please select a valid plan." }) }),
  premiumSummaryType: z.enum(["individual", "family", "prison_officer", "educators", "firefighters", "corporate"]).optional(),
  
  // Individual Membership Fields
  individualPlanOption: z.enum(["option1", "option2"]).optional(),
  catastropheLevel2Selected: z.boolean().optional().default(false),
  catastropheLevel3Selected: z.boolean().optional().default(false),

  // Family Scheme Fields
  familyDependentCategory: z.enum(familyCategoryValues).optional(),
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

  // Firefighters Scheme Fields
  firefighterMembershipType: z.enum(["individual", "family"]).optional(),
  // -> Individual Firefighter
  firefighterIndividualPersons: z.coerce.number().int().min(0).optional().default(1),
  firefighterIndividualOutpatient: z.enum(["none", "option1", "option2"]).optional().default("none"),
  firefighterIndividualCatastrophe2: z.boolean().optional().default(false),
  firefighterIndividualCatastrophe3: z.boolean().optional().default(false),
  // -> Family Firefighter
  firefighterFamilyCategory: z.enum(firefighterFamilyCategoryValues).optional(),
  firefighterFamilyPackage: z.enum(["option1", "option2"]).optional(),
  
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
  path: ["prisonOfficerMainMemberCount"],
});


export type RenewalFormValues = z.infer<typeof renewalFormSchema>;

    