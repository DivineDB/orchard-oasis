"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { EDITORIAL_EASE } from "@/components/explore/ExploreMotion";

interface EditorialSelectProps {
  id?: string;
  name?: string;
  label: string;
  placeholder?: string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
}

/**
 * Custom editorial underline dropdown menu matching Orchard Oasis's warm minimal palette.
 * Replaces the native OS <select> popup with a smooth animated cream popover.
 */
export function EditorialSelect({
  id,
  name,
  label,
  placeholder = "Select an option",
  options,
  value,
  onChange,
}: EditorialSelectProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function handleOutside(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <label
        htmlFor={id}
        className="block text-[10px] uppercase tracking-[0.18em] text-[#7c7972] mb-1.5"
      >
        {label}
      </label>
      {name && <input type="hidden" name={name} value={value} />}

      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="w-full flex items-center justify-between gap-3 bg-transparent border-0 border-b border-wire-ink/40 rounded-none px-0 py-2.5 text-left text-[15px] font-editorial focus:outline-none focus:border-wire-ink transition-colors cursor-pointer"
      >
        <span className={value ? "text-wire-ink" : "text-[#a8a49c]"}>
          {value || placeholder}
        </span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
          className="text-wire-muted shrink-0 inline-flex"
          aria-hidden="true"
        >
          <ChevronDown className="w-4 h-4" strokeWidth={1.5} />
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-label={label}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
            className="absolute left-0 right-0 top-[calc(100%+6px)] z-50 bg-[#faf8f4] border border-wire-border shadow-[0_14px_34px_rgba(28,27,25,0.08)] py-1.5 max-h-64 overflow-y-auto"
          >
            {options.map((opt) => {
              const isSelected = value === opt;
              return (
                <li key={opt} role="option" aria-selected={isSelected}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(opt);
                      setOpen(false);
                    }}
                    className={`w-full px-4 py-2.5 text-left font-editorial text-[14.5px] transition-colors cursor-pointer flex items-center justify-between ${
                      isSelected
                        ? "bg-wire-ink text-[#faf8f4]"
                        : "text-wire-ink hover:bg-[#efece4]"
                    }`}
                  >
                    <span>{opt}</span>
                    {isSelected && (
                      <span
                        aria-hidden="true"
                        className="text-[10px] font-mono tracking-[0.1em] uppercase opacity-75"
                      >
                        Selected
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

