
import { z } from "zod";

export const familyCategoryValues = [
  "Main Member",
] as const;

export const familyPremiumCalculatorSchema = z.object({
  familyCategory: z.enum(familyCategoryValues, {
    required_error: "Please select a family category.",
  }),
  planPackage: z.enum(["none", "option1", "option2"], {
    required_error: "Please select a plan package option.",
  }).default("none"),
});

export type FamilyPremiumCalculatorFormValues = z.infer<typeof familyPremiumCalculatorSchema>;
