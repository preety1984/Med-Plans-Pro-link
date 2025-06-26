
import { z } from "zod";

export const prisonOfficerPlanOptionValues = ["Option 1", "Option 2", "Option 3"] as const;

export const prisonOfficerCatastropheCoverValues = ["None", "Level 1", "Level 2", "Level 3", "Level 4"] as const;

export const prisonOfficersPremiumCalculatorSchema = z.object({
  mainMemberCount: z.coerce.number().int().min(0, "Count must be a positive number.").optional().default(0),
  adultDependantCount: z.coerce.number().int().min(0, "Count must be a positive number.").optional().default(0),
  childDependantCount: z.coerce.number().int().min(0, "Count must be a positive number.").optional().default(0),
  seniorMemberCount: z.coerce.number().int().min(0, "Count must be a positive number.").optional().default(0),
  planOption: z.enum(prisonOfficerPlanOptionValues, {
    required_error: "Please select a plan option.",
  }),
  catastropheCoverLevel: z.enum(prisonOfficerCatastropheCoverValues, {
    required_error: "Please select a catastrophe cover level.",
  }).default("None"),
}).refine(data => {
    if (data.planOption) {
        return (data.mainMemberCount ?? 0) > 0 ||
               (data.adultDependantCount ?? 0) > 0 ||
               (data.childDependantCount ?? 0) > 0 ||
               (data.seniorMemberCount ?? 0) > 0;
    }
    return true;
}, {
    message: "At least one member count must be greater than 0.",
    path: ["mainMemberCount"],
});

export type PrisonOfficersPremiumCalculatorFormValues = z.infer<typeof prisonOfficersPremiumCalculatorSchema>;
