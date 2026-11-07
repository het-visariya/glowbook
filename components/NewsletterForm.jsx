"use client";

import { useState } from "react";
import { subscribeNewsletter } from "@/lib/booking";
import Icon from "@/components/ui/Icon";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState({ status: "idle", message: "" });

  async function onSubmit(event) {
    event.preventDefault();
    setState({ status: "pending", message: "" });
    const response = await subscribeNewsletter(email);
    if (response.ok) {
      setEmail("");
      setState({ status: "success", message: response.message });
    } else {
      setState({ status: "error", message: response.error });
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <label
        htmlFor="newsletter-email"
        className="block text-white font-medium mb-3 text-sm"
      >
        News &amp; offers
      </label>
      <div className="flex gap-2">
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          aria-invalid={state.status === "error"}
          aria-describedby="newsletter-status"
          className="min-w-0 flex-1 min-h-[44px] rounded-full bg-white/5 border border-white/10 px-4 py-2 text-xs text-white placeholder:text-stone-500 outline-none focus:border-brand-400 transition-colors"
        />
        <button
          type="submit"
          disabled={state.status === "pending"}
          aria-label="Subscribe to news and offers"
          className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-brand-500 text-white hover:bg-brand-600 transition-colors disabled:opacity-60"
        >
          <Icon name="arrow-right" className="w-4 h-4" />
        </button>
      </div>
      <p
        id="newsletter-status"
        role="status"
        className={`mt-2 text-xs ${
          state.status === "error" ? "text-accent-400" : "text-brand-300"
        }`}
      >
        {state.message}
      </p>
    </form>
  );
}
