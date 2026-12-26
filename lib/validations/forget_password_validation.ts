// الرسائل هنا مفاتيح ترجمة من Auth.errors
import { z } from "zod";

export const forgetPasswordSchema = z.object({
  email: z.string().trim().min(1, "emailRequired").email("emailInvalid"),
});

export type ForgetPasswordFormValues = z.infer<typeof forgetPasswordSchema>;
