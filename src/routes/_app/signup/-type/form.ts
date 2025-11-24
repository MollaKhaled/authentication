import * as z from "zod";

export const FormSchema = z.object({
  name: z.string().optional(),
  email: z.email("Please enter a valid email address"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters long")
    .max(50, "Password is too long"),
  event_code: z.string().optional(),
 
});
export type TFormSchema = z.infer<typeof FormSchema>;
