export async function fetchSafe<T>(
  input: RequestInfo,
  init?: RequestInit,
  fallback?: T
): Promise<T> {
  try {
    const res = await fetch(input, init)

    if (!res.ok) {
      console.error("Fetch failed:", input, res.status)
      return fallback as T
    }

    return res.json()
  } catch (err) {
    console.error("Fetch error:", input, err)
    return fallback as T
  }
}
