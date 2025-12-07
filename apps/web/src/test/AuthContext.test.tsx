import { describe, it, expect, vi, beforeEach } from "vitest"
import { render, screen, fireEvent, waitFor } from "@testing-library/react"
import { AuthProvider, useAuth } from "@/contexts/AuthContext"

// Mock oRPC
vi.mock("@/lib/orpc", () => ({
  orpc: {
    auth: {
      login: {
        mutate: vi.fn(),
      },
      logout: {
        mutate: vi.fn(),
      },
    },
    health: {
      ping: {
        query: vi.fn().mockResolvedValue({ ok: true, time: Date.now() }),
      },
    },
  },
}))

// 测试组件
function TestComponent() {
  const { user, login, logout, loading } = useAuth()

  if (loading) return <div>加载中...</div>

  return (
    <div>
      <div data-testid="user-status">
        {user ? `用户: ${user.userId}` : "未登录"}
      </div>
      <button onClick={() => login("test-user")} data-testid="login-btn">
        登录
      </button>
      <button onClick={logout} data-testid="logout-btn">
        登出
      </button>
    </div>
  )
}

describe("AuthContext", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("应该显示未登录状态", () => {
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    )

    expect(screen.getByTestId("user-status")).toHaveTextContent("未登录")
  })

  it("应该能够处理登录", async () => {
    const { orpc } = await import("@/lib/orpc")
    
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    )

    fireEvent.click(screen.getByTestId("login-btn"))

    await waitFor(() => {
      expect(orpc.auth.login.mutate).toHaveBeenCalledWith({ userId: "test-user" })
      expect(screen.getByTestId("user-status")).toHaveTextContent("用户: test-user")
    })
  })

  it("应该能够处理登出", async () => {
    const { orpc } = await import("@/lib/orpc")
    
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    )

    // 先登录
    fireEvent.click(screen.getByTestId("login-btn"))

    await waitFor(() => {
      expect(screen.getByTestId("user-status")).toHaveTextContent("用户: test-user")
    })

    // 然后登出
    fireEvent.click(screen.getByTestId("logout-btn"))

    await waitFor(() => {
      expect(orpc.auth.logout.mutate).toHaveBeenCalled()
      expect(screen.getByTestId("user-status")).toHaveTextContent("未登录")
    })
  })
})