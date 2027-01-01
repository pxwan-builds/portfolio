"use client";

import { useState } from "react";
import { Send } from "lucide-react";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "",
          ...form,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus({ type: "ok", text: "Message sent! I'll reply soon." });
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus({
          type: "err",
          text: "Failed to send message. Please try again or email directly.",
        });
      }
    } catch {
      setStatus({
        type: "err",
        text: "An error occurred. Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label
          htmlFor="name"
          className="block font-mono text-xs uppercase tracking-[0.16em] text-zinc-400 mb-2"
        >
          Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
          placeholder="Your name"
          className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/[0.03] text-zinc-100 placeholder:text-zinc-600 focus:border-sky-300/60 transition-colors"
        />
      </div>
      <div>
        <label
          htmlFor="email"
          className="block font-mono text-xs uppercase tracking-[0.16em] text-zinc-400 mb-2"
        >
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          required
          placeholder="you@example.com"
          className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/[0.03] text-zinc-100 placeholder:text-zinc-600 focus:border-sky-300/60 transition-colors"
        />
      </div>
      <div>
        <label
          htmlFor="message"
          className="block font-mono text-xs uppercase tracking-[0.16em] text-zinc-400 mb-2"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          value={form.message}
          onChange={handleChange}
          required
          rows={5}
          placeholder="Tell me about your project or role..."
          className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/[0.03] text-zinc-100 placeholder:text-zinc-600 focus:border-sky-300/60 transition-colors resize-none"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-zinc-50 text-zinc-950 font-semibold text-sm hover:bg-sky-200 transition-colors disabled:opacity-60"
      >
        <Send size={15} />
        <span>{loading ? "Sending..." : "Send Message"}</span>
      </button>
      {status && (
        <div
          className={`text-sm font-mono ${
            status.type === "ok" ? "text-emerald-300" : "text-rose-300"
          }`}
        >
          {status.text}
        </div>
      )}
    </form>
  );
}
