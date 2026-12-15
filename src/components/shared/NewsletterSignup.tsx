"use client";

import { useState, type FormEvent } from "react";
import { AGENT } from "@/config/agent";

type Status = "idle" | "submitting" | "success" | "error";

/** Footer newsletter signup. Posts to /api/newsletter. */
export function NewsletterSignup() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = data.get("email")?.toString().trim() ?? "";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter a valid email address");
      setStatus("error");
      return;
    }
    setStatus("submitting");
    setError("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          firstName: data.get("firstName"),
          company: data.get("company"), // honeypot
          sourcePage: window.location.pathname,
        }),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(body.error ?? `HTTP ${res.status}`);
      }
      setStatus("success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setStatus("error");
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-end">
      <div>
        <p className="rf-eyebrow text-rf-ochre mb-3">The Westside Letter</p>
        <p className="font-serif text-2xl md:text-3xl text-white leading-snug max-w-lg">
          Market insight from {AGENT.firstName}, a few times a year.
        </p>
        <p className="rf-body-sm text-white/55 mt-3 max-w-lg">
          What&apos;s selling, what it&apos;s selling for, and what it means for
          your home. No spam, unsubscribe any time.
        </p>
      </div>

      {status === "success" ? (
        <p className="rf-body text-white" role="status">
          You&apos;re on the list. Thank you!
        </p>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <label className="sr-only" htmlFor="newsletter-first">First name</label>
            <input
              id="newsletter-first"
              name="firstName"
              type="text"
              autoComplete="given-name"
              placeholder="First name"
              className="sm:w-36 min-w-0 bg-transparent border-b border-white/30 py-3 text-white placeholder:text-white/40 focus:border-rf-ochre outline-none transition-colors"
            />
            <label className="sr-only" htmlFor="newsletter-email">Email</label>
            <input
              id="newsletter-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@example.com"
              className="flex-1 min-w-0 bg-transparent border-b border-white/30 py-3 text-white placeholder:text-white/40 focus:border-rf-ochre outline-none transition-colors"
            />
            <input
              type="text"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />
            <button
              type="submit"
              disabled={status === "submitting"}
              className="rf-btn-solid bg-rf-accent border-rf-accent hover:bg-rf-ochre hover:border-rf-ochre hover:text-rf-text-dark disabled:opacity-50 sm:self-end justify-center"
            >
              {status === "submitting" ? "Joining..." : "Subscribe"}
            </button>
          </div>
          {status === "error" && (
            <p className="text-xs text-rf-ochre" role="alert">{error}</p>
          )}
        </form>
      )}
    </div>
  );
}
