"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { locales, localeNames, getFlagUrl, type Locale } from "@/i18n/config";

interface LanguageSelectorProps {
  currentLocale: string;
}

function FlagImage({ locale, size = "default" }: { locale: Locale; size?: "default" | "small" }) {
  const dim = size === "small" ? { width: 16, height: 12 } : { width: 20, height: 15 };
  return (
    <img
      src={getFlagUrl(locale)}
      alt={locale.toUpperCase()}
      width={dim.width}
      height={dim.height}
      className="rounded-[2px] object-cover shrink-0"
      style={{ boxShadow: "0 0 0 1px rgba(0,0,0,0.08)" }}
    />
  );
}

export default function LanguageSelector({ currentLocale }: LanguageSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLocaleChange = (locale: Locale) => {
    document.cookie = `NEXT_LOCALE=${locale}; path=/; max-age=31536000; SameSite=Lax`;
    setIsOpen(false);
    router.refresh();
  };

  const current = currentLocale as Locale;

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Trigger button */}
      <button
        onClick={() => setIsOpen((v) => !v)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-nordic-dark/10 hover:border-mosque/40 bg-white hover:bg-mosque/5 transition-all text-sm font-medium text-nordic-dark"
        aria-label="Select language"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <FlagImage locale={current} />
        <span className="hidden sm:inline">{localeNames[current]}</span>
        <span
          className={`material-icons text-sm text-nordic-muted transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        >
          expand_more
        </span>
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div
          role="listbox"
          className="absolute right-0 mt-2 w-48 bg-white border border-nordic-dark/10 rounded-xl shadow-xl shadow-nordic-dark/10 overflow-hidden z-50"
          style={{ animation: "fadeSlideIn 0.15s ease-out" }}
        >
          {locales.map((locale) => {
            const isActive = locale === current;
            return (
              <button
                key={locale}
                role="option"
                aria-selected={isActive}
                onClick={() => handleLocaleChange(locale)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors text-left ${
                  isActive
                    ? "bg-mosque/10 text-mosque font-semibold"
                    : "text-nordic-dark hover:bg-mosque/5 hover:text-mosque"
                }`}
              >
                <FlagImage locale={locale} />
                <span className="flex-1">{localeNames[locale]}</span>
                {isActive && (
                  <span className="material-icons text-sm text-mosque">check</span>
                )}
              </button>
            );
          })}
        </div>
      )}

      <style jsx>{`
        @keyframes fadeSlideIn {
          from {
            opacity: 0;
            transform: translateY(-6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
