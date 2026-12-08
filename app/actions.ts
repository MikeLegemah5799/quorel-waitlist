"use server";

import { headers } from "next/headers";
import { POLICY_VERSION } from "./site";

export type WaitlistState = {
  status: "idle" | "success" | "error";
  message?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SOURCES = new Set(["hero", "cta"]);

// Per-client rate limit. Counters live in server memory, so on serverless the limit is per
// instance: a brake on scripted spam, not a global quota. Add an edge rule for a hard cap.
const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(key: string, now: number): boolean {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
  }
  return recent.length > MAX_PER_WINDOW;
}

export async function joinWaitlist(
  _prev: WaitlistState,
  formData: FormData,
): Promise<WaitlistState> {
  if (formData.get("company")) return { status: "success" }; // honeypot: say nothing to bots

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  const now = Date.now();
  if (rateLimited(ip, now)) {
    return { status: "error", message: "Too many attempts. Please wait a few minutes and try again." };
  }

  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return { status: "error", message: "Enter a valid work email to join." };
  }
  const rawSource = String(formData.get("source") ?? "");
  const source = SOURCES.has(rawSource) ? rawSource : "unknown";

  const url = process.env.WAITLIST_SHEET_URL;
  const secret = process.env.WAITLIST_SHEET_SECRET;
  if (!url || !secret) {
    console.error("[waitlist] WAITLIST_SHEET_URL / WAITLIST_SHEET_SECRET not set");
    return { status: "error", message: "Something went wrong. Please try again later." };
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        secret,
        email,
        source,
        // Submitting the form under the privacy notice is the consent; record when and under which version.
        consentAt: new Date(now).toISOString(),
        policyVersion: POLICY_VERSION,
      }),
      cache: "no-store",
    });
    const text = await res.text();
    let ok = false;
    try {
      ok = res.ok && JSON.parse(text).ok === true;
    } catch {}
    if (!ok) {
      throw new Error(`sheet responded ${res.status}: ${text.replace(/\s+/g, " ").slice(0, 120)}`);
    }
  } catch (err) {
    console.error("[waitlist] failed to save signup", err); // never log the email address
    return { status: "error", message: "Something went wrong. Please try again." };
  }
  return { status: "success" };
}
