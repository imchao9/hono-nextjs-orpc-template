import { createORPCClient } from "@orpc/client"
import { httpBatchLink } from "@orpc/client/links"
import type { AppRouter } from "@app/types/orpc"
import { authInterceptor, retryInterceptor } from "./interceptors"

export const orpc = createORPCClient<AppRouter>({
  links: [
    authInterceptor,
    retryInterceptor,
    httpBatchLink({
      url: `${process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3002'}/api/orpc`,
    }),
  ],
})