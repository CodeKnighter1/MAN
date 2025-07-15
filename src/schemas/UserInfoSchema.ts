import * as z from "zod";

export const userInfoSchema = z.object({
      phone: z.string().length(13, "raqam notog'ri").regex(/^\+998\d{9}$/, "raqam +998 formatda bolishi kerak"),
      name: z.string().min(3, "Iltimos ismingizni kiriting")
})

export type userInfoSchemaType = z.infer<typeof userInfoSchema>