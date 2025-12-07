import { clsx } from "clsx"
import { PropsWithChildren } from "react"

type ButtonProps = PropsWithChildren<{
  variant?: "primary" | "ghost"
}>

export function Button({ children, variant = "primary" }: ButtonProps) {
  const base = "inline-flex items-center justify-center rounded px-3 py-2 text-sm font-medium"
  const style =
    variant === "primary"
      ? "bg-black text-white hover:bg-black/80"
      : "bg-transparent text-black border border-black/10 hover:border-black/30"
  return <button className={clsx(base, style)}>{children}</button>
}

