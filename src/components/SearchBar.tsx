"use client";

import { useState } from "react";

const suggestions = [
  "BACnet MS/TP",
  "AHU PID",
  "Modbus RTU",
  "Chiller sequencing",
];

export function SearchBar({ placeholder }: { placeholder?: string }) {
  const [value, setValue] = useState("");

  return (
    <div>
      <label htmlFor="community-search" className="sr-only">
        Search questions, articles, engineers, and tags
      </label>
      <div className="flex items-center gap-3 border border-border-strong px-4 py-3 focus-within:border-signal transition-colors">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="text-ink-faint shrink-0">
          <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.5" />
          <path d="M21 21l-4.3-4.3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <input
          id="community-search"
          type="search"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder ?? "Search questions, articles, engineers, tags…"}
          className="focus-ring w-full bg-transparent text-sm text-ink placeholder:text-ink-faint outline-none"
        />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {suggestions.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setValue(s)}
            className="focus-ring font-mono text-[11px] text-ink-faint border border-border px-2.5 py-1 hover:text-signal hover:border-signal/60 transition-colors"
          >
            {s}
          </button>
        ))}
      </div>
      <p className="mt-3 text-xs text-ink-faint">
        Search runs against demo content in Phase 1. A real search backend can be connected in Phase 2.
      </p>
    </div>
  );
}
