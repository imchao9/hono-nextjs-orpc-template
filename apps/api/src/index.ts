import { Hono } from "hono"
import { serve } from "@hono/node-server"
import { createRouter, procedure, z } from "@orpc/server"
import Redis from "ioredis"
import { getCookie, setCookie, deleteCookie } from "hono/cookie"
import "dotenv/config"

const redis = new Redis(process.env.REDIS_URL ?? "redis://:redis123@localhost:6379")

const healthRouter = createRouter({
  ping: procedure.query(() => ({ ok: true, time: Date.now() })),
})

const authRouter = createRouter({
  login: procedure
    .input(z.object({ userId: z.string() }))
    .mutation(async ({ input, ctx }) => {
      const token = `token:${input.userId}:${Date.now()}`
      await redis.set(token, input.userId, "EX", 60 * 60 * 24)
      setCookie(ctx.res, process.env.AUTH_COOKIE_NAME ?? "app_auth", token, {
        httpOnly: true,
        sameSite: "lax",
        maxAge: 60 * 60 * 24,
      })
      return { ok: true }
    }),
  logout: procedure.mutation(async ({ ctx }) => {
    const token = getCookie(ctx.req, process.env.AUTH_COOKIE_NAME ?? "app_auth")
    if (token) {
      await redis.del(token)
      deleteCookie(ctx.res, process.env.AUTH_COOKIE_NAME ?? "app_auth")
    }
    return { ok: true }
  }),
})

const appRouter = createRouter({
  health: healthRouter,
  auth: authRouter,
})

const app = new Hono()

app.get("/health", (c) => c.json({ ok: true, time: Date.now() }))
app.route("/api/orpc", appRouter.hono())

const port = Number(process.env.PORT_API ?? 3002)
serve({ fetch: app.fetch, port })
console.log(`[api] running at http://localhost:${port}`)

