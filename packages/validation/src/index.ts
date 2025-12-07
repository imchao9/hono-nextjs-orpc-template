import { z } from "zod"

export const LoginSchema = z.object({
  userId: z.string(),
})

export type LoginInput = z.infer<typeof LoginSchema>

