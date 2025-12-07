"use client"

import { createContext, useContext, useEffect, useState, ReactNode } from "react"
import { orpc } from "@/lib/orpc"

type User = {
  userId: string
}

type AuthContextType = {
  user: User | null
  loading: boolean
  login: (userId: string) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // 检查认证状态
    checkAuthStatus()
  }, [])

  const checkAuthStatus = async () => {
    try {
      // 这里可以添加检查认证状态的逻辑
      // 比如调用一个 /auth/me 接口
    } catch (error) {
      console.error("检查认证状态失败:", error)
    } finally {
      setLoading(false)
    }
  }

  const login = async (userId: string) => {
    try {
      await orpc.auth.login.mutate({ userId })
      setUser({ userId })
    } catch (error) {
      console.error("登录失败:", error)
      throw error
    }
  }

  const logout = async () => {
    try {
      await orpc.auth.logout.mutate()
      setUser(null)
    } catch (error) {
      console.error("登出失败:", error)
      throw error
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth 必须在 AuthProvider 内使用")
  }
  return context
}