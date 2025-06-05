
import { z } from "zod";

// The dependentCategory field and its related enum/array are removed
// as family size will be fixed to "Main Member" in the calculator.

export const familyPremiumCalculatorSchema = z.object({
  planPackage: z.enum(["option1", "option2"], {
    required_error: "You must select a plan package (Option 1 or Option 2).",
  }),
});

export type FamilyPremiumCalculatorFormValues = z.infer<typeof familyPremiumCalculatorSchema>;
