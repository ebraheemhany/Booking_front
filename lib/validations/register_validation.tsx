// الرسائل هنا مفاتيح ترجمة من Auth.errors
import { z } from "zod";

export const registerSchema = z.object({
  first_name: z.string().trim().min(3, "nameShort"),
  last_name: z.string().trim().min(3, "nameShort"),
  email: z
    .string()
    .trim()
    .min(1, "emailRequired")
    .max(100, "emailInvalid")
    .email("emailInvalid"),
  // "admin" مش متاح هنا عمدًا: صلاحية الأدمن لازم تتحدد من السيرفر بس
  role: z.enum(["customer", "owner"], { message: "roleRequired" }),
  password: z
    .string()
    .min(8, "passwordLength")
    .regex(/[A-Z]/, "passwordUpper")
    .regex(/[0-9]/, "passwordNumber"),
});

export type RegisterFormValues = z.infer<typeof registerSchema>;
