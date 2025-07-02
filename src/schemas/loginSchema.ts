import { z } from "zod";

export const loginSchema = z.object({
  identifier: z.string().min(3, {
    message: "Username or email must be at least 3 characters.",
  }),
  password: z.string().min(6, {
    message: "Password must be at least 6 characters.",
  }),
});

export type LoginValues = z.infer<typeof loginSchema>;
