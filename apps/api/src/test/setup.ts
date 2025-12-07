import { expect, beforeEach, afterEach, vi } from "vitest"

// Mock Redis
vi.mock("ioredis", () => ({
  default: vi.fn().mockImplementation(() => ({
    set: vi.fn(),
    del: vi.fn(),
    get: vi.fn(),
    quit: vi.fn(),
  })),
}))

// Mock dotenv
vi.mock("dotenv", () => ({
  config: vi.fn(),
}))

// 全局测试设置
global.fetch = vi.fn()

// 每个测试前清理
beforeEach(() => {
  vi.clearAllMocks()
})

// 每个测试后清理
afterEach(() => {
  vi.restoreAllMocks()
})