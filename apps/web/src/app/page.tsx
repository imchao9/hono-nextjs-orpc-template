export default function Page() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="text-center space-y-2">
        <p className="text-sm text-muted-foreground">Welcome to</p>
        <h1 className="text-3xl font-bold">@app/web scaffold</h1>
        <p className="text-base text-muted-foreground">
          接入 oRPC/TanStack Query 后，直接调用 `/api/orpc` 的 procedure path。
        </p>
      </div>
    </main>
  )
}

