"use client";

import { Search, X } from "lucide-react";

interface BlogSearchProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function BlogSearch({
  value,
  onChange,
  placeholder = "Search articles...",
}: BlogSearchProps) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

      <h3 className="mb-5 text-xl font-bold text-slate-900">
        Search
      </h3>

      <div className="relative">

        {/* Search Icon */}

        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        />

        {/* Input */}

        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-11 text-sm outline-none transition focus:border-blue-600 focus:bg-white"
        />

        {/* Clear Button */}

        {value && (
          <button
            onClick={() => onChange("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-red-500"
          >
            <X size={18} />
          </button>
        )}

      </div>

    </div>
  );
}