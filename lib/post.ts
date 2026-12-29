// Runs in the browser: sends JSON to one of our own API routes. Throws an Error with a message you can show.
export async function post<T>(url: string, body: object): Promise<T> {
  let res: Response;
  try {
    res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  } catch {
    throw new Error("Could not reach the app. Check your internet connection.");
  }
  const data = await res.json().catch(() => null);
  if (!res.ok || !data) throw new Error(data?.error ?? "Something went wrong. Please try again.");
  return data as T;
}
