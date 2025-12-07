import { vi, describe, it, expect, beforeEach, afterEach } from "vitest"
import { Hono } from "hono"
import { serve } from "@hono/node-server"
import { createRouter, procedure, z } from "@orpc/server"
import Redis from "ioredis"
import { getCookie, setCookie, deleteCookie } from "hono/cookie"

// Mock Redis
vi.mock("ioredis")

// Test router setup
const testRouter = createRouter({
  login: procedure
    .input(z.object({ userId: z.string() }))
    .mutation(async ({ input, ctx }) => {
      const mockRedis = {
        set: vi.fn().mockResolvedValue("OK"),
      }
      const token = `token:${input.userId}:${Date.now()}`
      await mockRedis.set(token, input.userId, "EX", 60 * 60 * 24)
      setCookie(ctx.res, "app_auth", token, {
        httpOnly: true,
        sameSite: "lax",
        maxAge: 60 * 60 * 24,
      })
      return { ok: true }
    }),
  logout: procedure.mutation(async ({ ctx }) => {
    const mockRedis = {
      del: vi.fn().mockResolvedValue(1),
    }
    const token = "test-token"
    await mockRedis.del(token)
    deleteCookie(ctx.res, "app_auth")
    return { ok: true }
  }),
})

describe("Auth API", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it("should handle login", async () => {
     const mockInput: { userId: string } = { userId: "test-user" }
     
     // Mock context for login
     const mockCtx = {
       res: {
         headers: new Headers(),
       },
       req: {
         raw: {
           headers: new Headers(),
         },
       },
     }

     // Test the login procedure
     const result = await testRouter.login.mutate(mockInput, mockCtx)
     expect(result).toEqual({ ok: true })
   })

   it("should handle logout", async () => {
     // Mock context for logout
     const mockCtx = {
       res: {
         headers: new Headers(),
       },
       req: {
         raw: {
           headers: new Headers(),
         },
       },
     }

     // Test the logout procedure
     const result = await testRouter.logout.mutate({}, mockCtx)
     expect(result).toEqual({ ok: true })
   })
 })