
import { z } from "zod";

export const educatorCategoryValues = [
  "Educator Only",
  "Educator + 1 Dependent",
  "Educator + 2 Dependents",
  "Educator + 3 Dependents",
  "Educator + 4 Dependents",
  "Educator + 5 Dependents"
] as const;

export const educatorsPremiumCalculatorSchema = z.object({
  educatorCategory: z.enum(educatorCategoryValues, {
    required_error: "Please select an educator category.",
  }),
  planPackage: z.enum(["none", "option1", "option2"], {
    required_error: "Please select a plan package option.",
  }).default("none"),
});

export type EducatorsPremiumCalculatorFormValues = z.infer<typeof educatorsPremiumCalculatorSchema>;
