
import { z } from "zod";

export const prisonOfficerMemberCategoryValues = [
  "Main Member (up to age 65)",
  "Adult Dependant (Spouse)",
  "Child Dependant (below 18)",
  "Members above 65 years old"
] as const;

export const prisonOfficerPlanOptionValues = ["Option 1", "Option 2", "Option 3"] as const;

export const prisonOfficerCatastropheCoverValues = ["None", "Level 1", "Level 2", "Level 3", "Level 4"] as const;

export const prisonOfficersPremiumCalculatorSchema = z.object({
  memberCategory: z.enum(prisonOfficerMemberCategoryValues, {
    required_error: "Please select a member category.",
  }),
  planOption: z.enum(prisonOfficerPlanOptionValues, {
    required_error: "Please select a plan option.",
  }),
  catastropheCoverLevel: z.enum(prisonOfficerCatastropheCoverValues, {
    required_error: "Please select a catastrophe cover level.",
  }).default("None"),
});

export type PrisonOfficersPremiumCalculatorFormValues = z.infer<typeof prisonOfficersPremiumCalculatorSchema>;
