"use client";

import { useState } from "react";
import Robot from "@/components/Robot";

export default function EnterPage() {
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function enter(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/enter", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code }) });
      if (res.ok) return window.location.replace("/"); // a full load, so the server sees the new cookie
      setError((await res.json()).error);
    } catch {
      setError("Could not reach the app. Please try again.");
    }
    setBusy(false);
  }

  return (
    <form onSubmit={enter} className="card pop-in mx-auto mt-8 max-w-md p-8 text-center">
      <Robot whole className="mx-auto w-28" />
      <h1 className="mt-4 text-4xl">Welcome to Yapgrade</h1>
      <label htmlFor="code" className="mt-3 block text-lg text-muted">Enter your access code to start.</label>
      <input id="code" type="password" autoComplete="current-password" required autoFocus value={code} onChange={(e) => setCode(e.target.value)}
        className="mt-4 w-full rounded-control border border-line bg-white px-4 py-3 text-center text-lg" />
      <button className="btn btn-primary mt-4 w-full justify-center" disabled={busy}>{busy ? "Checking…" : "Open Yapgrade"}</button>
      {error && <p role="alert" className="mt-4 rounded-card bg-error-bg p-3 text-error">{error}</p>}
    </form>
  );
}
