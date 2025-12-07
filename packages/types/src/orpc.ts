import { z } from "zod"

// Health procedures schema
export const HealthOutput = z.object({
  ok: z.boolean(),
  time: z.number(),
})

export type HealthOutput = z.infer<typeof HealthOutput>

// Auth procedures schema
export const LoginInput = z.object({
  userId: z.string(),
})

export const LoginOutput = z.object({
  ok: z.boolean(),
})

export type LoginInput = z.infer<typeof LoginInput>
export type LoginOutput = z.infer<typeof LoginOutput>

export const LogoutOutput = z.object({
  ok: z.boolean(),
})

export type LogoutOutput = z.infer<typeof LogoutOutput>