
import { z } from "zod";

export const firefighterIndividualPremiumCalculatorSchema = z.object({
  numberOfPersons: z.coerce.number().int().min(1, { message: "At least one person must be covered." }).default(1),
  outpatientOption: z.enum(["none", "option1", "option2"], {
    errorMap: () => ({ message: "Please select a valid outpatient option." })
  }).default("none"),
  catastropheLevel2: z.boolean().default(false),
  catastropheLevel3: z.boolean().default(false),
});

export type FirefighterIndividualPremiumCalculatorFormValues = z.infer<typeof firefighterIndividualPremiumCalculatorSchema>;
