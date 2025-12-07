import { createInterceptor } from "@orpc/client"
import type { AppRouter } from "@app/types/orpc"

// 请求拦截器：自动添加认证头或处理认证失败
export const authInterceptor = createInterceptor<AppRouter>({
  onRequest: async ({ request, next }) => {
    // 可以在此处添加额外的请求头
    // 比如自动获取 token 并添加到 header
    return next(request)
  },
  onResponse: async ({ response, next }) => {
    // 处理响应，检查认证状态
    if (response.status === 401) {
      // 处理未认证情况，比如跳转到登录页或清理认证状态
      console.warn("认证失败，需要重新登录")
      // 可以在这里触发自定义事件或调用认证上下文的登出方法
    }
    return next(response)
  },
  onError: async ({ error, next }) => {
    // 处理请求错误
    console.error("请求失败:", error)
    return next()
  },
})

// 重试拦截器：处理临时网络错误
export const retryInterceptor = createInterceptor<AppRouter>({
  onRequest: async ({ request, next }) => {
    return next(request)
  },
  onResponse: async ({ response, next }) => {
    // 对 5xx 错误进行有限重试
    if (response.status >= 500 && response.status < 600) {
      throw new Error(`服务器错误: ${response.status}`)
    }
    return next(response)
  },
})