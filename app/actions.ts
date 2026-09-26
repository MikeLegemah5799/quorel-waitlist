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

  // TODO: persist to your provider (Resend, Loops, Supabase, etc.).
  console.log("[waitlist]", { email });
  return { status: "success" };
}
