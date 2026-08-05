"use client";

import { Mail, Send } from "lucide-react";

interface NewsletterProps {
  email: string;
  onEmailChange: (value: string) => void;
  onSubmit: () => void;
  loading?: boolean;
}

export default function Newsletter({
  email,
  onEmailChange,
  onSubmit,
  loading = false,
}: NewsletterProps) {
  return (
    <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 p-8 text-white shadow-xl">

      {/* Icon */}

      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">

        <Mail size={30} />

      </div>

      {/* Heading */}

      <h3 className="text-2xl font-bold">
        Stay Updated
      </h3>

      <p className="mt-3 text-sm leading-7 text-blue-100">
        Get the latest technology insights, development tips,
        AI updates, and company news delivered straight to your inbox.
      </p>

      {/* Form */}

      <div className="mt-8 space-y-4">

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => onEmailChange(e.target.value)}
          className="h-12 w-full rounded-xl border border-white/20 bg-white/10 px-4 text-white placeholder:text-blue-200 outline-none backdrop-blur-sm transition focus:border-white focus:bg-white/20"
        />

        <button
          type="button"
          disabled={loading}
          onClick={onSubmit}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-white font-semibold text-blue-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            "Subscribing..."
          ) : (
            <>
              <Send size={18} />
              Subscribe Now
            </>
          )}
        </button>

      </div>

      {/* Footer */}

      <p className="mt-5 text-center text-xs text-blue-100">
        No spam. Unsubscribe anytime.
      </p>

    </div>
  );
}