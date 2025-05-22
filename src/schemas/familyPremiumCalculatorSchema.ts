
import { z } from "zod";

const dependentCategoryDisplayMap = {
  "Main Member": "Main Member",
  "Main Member + 1 Dependent": "Main Member + 1 Dependent",
  "Main Member + 2 Dependents": "Main Member + 2 Dependents",
  "Main Member + 3 Dependents": "Main Member + 3 Dependents",
  "Main Member + 4 Dependents": "Main Member + 4 Dependents",
  "Main Member + 5 Dependents": "Main Member + 5 Dependents",
} as const;

export const dependentCategories = Object.keys(dependentCategoryDisplayMap) as [keyof typeof dependentCategoryDisplayMap];

export const familyPremiumCalculatorSchema = z.object({
  dependentCategory: z.enum(dependentCategories, {
    required_error: "Please select the number of members.",
  }),
  planPackage: z.enum(["option1", "option2"], { 
    required_error: "You must select a plan package (Option 1 or Option 2).",
  }),
});

export type FamilyPremiumCalculatorFormValues = z.infer<typeof familyPremiumCalculatorSchema>;
