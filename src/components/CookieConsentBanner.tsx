"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const CONSENT_KEY = "psr_cookie_consent";

export default function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!window.localStorage.getItem(CONSENT_KEY)) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  const handleChoice = (choice: "all" | "essential") => {
    try {
      window.localStorage.setItem(CONSENT_KEY, choice);
      const win = window as unknown as {
        gtag?: (command: string, action: string, params: Record<string, string>) => void;
      };
      if (typeof win.gtag === "function") {
        win.gtag("consent", "update", {
          analytics_storage: choice === "all" ? "granted" : "denied",
          ad_storage: choice === "all" ? "granted" : "denied",
        });
      }
    } catch {
      // Ignore storage errors
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie Consent"
      className="fixed bottom-4 left-4 right-4 z-50 rounded-2xl border border-slate-700 bg-slate-900/95 p-4 text-slate-100 shadow-2xl md:left-auto md:right-6 md:max-w-md"
    >
      <p className="text-xs leading-relaxed text-slate-200">
        PSR.BD সেশন নিরাপত্তা এবং সাইটের মানোন্নয়নে কুকি ও Google Analytics ব্যবহার করে।{" "}
        <Link href="/cookies" className="font-semibold text-emerald-400 underline hover:text-emerald-300">
          Cookie Policy
        </Link>
      </p>
      <div className="mt-3 flex flex-wrap items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => handleChoice("essential")}
          className="cursor-pointer rounded-lg border border-slate-600 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-800"
        >
          Essential Only
        </button>
        <button
          type="button"
          onClick={() => handleChoice("all")}
          className="cursor-pointer rounded-lg bg-emerald-500 px-3.5 py-1.5 text-xs font-bold text-slate-950 hover:bg-emerald-400"
        >
          Accept All
        </button>
      </div>
    </div>
  );
}
