"use client";

import { useState } from "react";

// ============================================================================
// ANKAFORGE — TOS CHECKBOX (Chargeback Kalkanı)
// SRS 7.3: "Bu tasarım yapay zeka ile bana özel üretilmiştir,
// iade edilemeyeceğini onaylıyorum." işaretlenmeden ödeme yapılamaz.
// ============================================================================

interface TOSCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function TOSCheckbox({ checked, onChange }: TOSCheckboxProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <label
      className="flex items-start gap-3 cursor-pointer group select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Custom Checkbox */}
      <div className="relative flex-shrink-0 mt-0.5">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="sr-only peer"
        />
        <div
          className={`w-5 h-5 rounded-md border-2 transition-all duration-300 flex items-center justify-center ${
            checked
              ? "bg-neon border-neon shadow-neon"
              : isHovered
                ? "border-neon/50 bg-neon/5"
                : "border-white/20 bg-white/5"
          }`}
        >
          {checked && (
            <svg
              className="w-3 h-3 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={3}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m4.5 12.75 6 6 9-13.5"
              />
            </svg>
          )}
        </div>
      </div>

      {/* Metin */}
      <span
        className={`text-xs leading-relaxed transition-colors duration-300 ${
          checked ? "text-ghost-light" : "text-ghost-dark"
        }`}
      >
        Bu tasarım{" "}
        <span className="text-neon-light font-medium">
          yapay zeka ile bana özel
        </span>{" "}
        üretilmiştir. Kişiye özel üretim nedeniyle{" "}
        <span className="text-white font-medium">
          iade edilemeyeceğini
        </span>{" "}
        onaylıyorum.
      </span>
    </label>
  );
}
