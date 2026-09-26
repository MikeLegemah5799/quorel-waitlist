"use server";

export type WaitlistState = {
  status: "idle" | "success" | "error";
  message?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function joinWaitlist(
  _prev: WaitlistState,
  formData: FormData,
): Promise<WaitlistState> {
  if (formData.get("company")) return { status: "success" }; // honeypot

  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return { status: "error", message: "Enter a valid work email to join." };
  }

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
      body: JSON.stringify({ secret, email, source: String(formData.get("source") ?? "") }),
      cache: "no-store",
    });
    const text = await res.text();
    let ok = false;
    try {
      ok = res.ok && JSON.parse(text).ok === true;
    } catch {}
    if (!ok) {
      throw new Error(
        `sheet responded ${res.status}: ${text.replace(/\s+/g, " ").slice(0, 120)}`,
      );
    }
  } catch (err) {
    console.error("[waitlist] failed to save signup", err);
    return { status: "error", message: "Something went wrong. Please try again." };
  }
  return { status: "success" };
}
