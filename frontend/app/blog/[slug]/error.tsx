"use client"

export default function Error({
  error,
  reset,
}: {
  error: Error
  reset: () => void
}) {
  return (
    <main className="prose mx-auto py-16">
      <h1>Something went wrong</h1>
      <p>We couldn’t load this post right now.</p>
      <button onClick={reset}>Try again</button>
    </main>
  )
}