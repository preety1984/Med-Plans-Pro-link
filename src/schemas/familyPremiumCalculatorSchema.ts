
import { z } from "zod";

export const familyPremiumCalculatorSchema = z.object({
  numberOfPersons: z.number().int().min(1, { message: "At least one person must be covered." }).default(1),
  outpatientOption: z.enum(["none", "option1", "option2"], {
    errorMap: () => ({ message: "Please select a valid outpatient option." })
  }).default("none"),
  catastropheLevel2: z.boolean().default(false),
  catastropheLevel3: z.boolean().default(false),
});

export type FamilyPremiumCalculatorFormValues = z.infer<typeof familyPremiumCalculatorSchema>;
