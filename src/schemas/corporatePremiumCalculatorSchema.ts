
import { z } from "zod";

export const corporatePremiumCalculatorSchema = z.object({
  numberOfEmployees: z.coerce.number().int().min(1, { message: "At least one employee is required." }).default(1),
  outpatientOption: z.enum(["option1", "option2"], {
    required_error: "Please select an outpatient option.",
  }),
  catastropheOption: z.enum(["level1", "level2", "level3"], {
    required_error: "Please select a catastrophe cover level.",
  }),
});

export type CorporatePremiumCalculatorFormValues = z.infer<typeof corporatePremiumCalculatorSchema>;
