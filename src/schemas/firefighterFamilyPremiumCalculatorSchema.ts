
import { z } from "zod";

export const firefighterFamilyCategoryValues = [
  "Family Only",
  "Family + 1 Dependent",
  "Family + 2 Dependents",
  "Family + 3 Dependents",
  "Family + 4 Dependents",
  "Family + 5 Dependents"
] as const;

export const firefighterFamilyPremiumCalculatorSchema = z.object({
  familyCategory: z.enum(firefighterFamilyCategoryValues, {
    required_error: "Please select a family category.",
  }),
  planPackage: z.enum(["option1", "option2"], { // Assuming "none" is not an option here based on premium table
    required_error: "Please select a plan package option.",
  }),
});

export type FirefighterFamilyPremiumCalculatorFormValues = z.infer<typeof firefighterFamilyPremiumCalculatorSchema>;
