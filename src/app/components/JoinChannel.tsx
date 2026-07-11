"use client";

import { useEffect, useState } from "react";

export const WHATSAPP_CHANNEL_URL =
  "https://whatsapp.com/channel/0029Vb8ZXz15vKA6Pd1Y4k2y";

export default function JoinChannel() {
  const [redirecting, setRedirecting] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        window.location.assign(WHATSAPP_CHANNEL_URL);
      } catch {
        setRedirecting(false);
      }
    }, 1000);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="animate-fade-up-delay-2 flex w-full max-w-md flex-col items-center gap-4">
      <a
        href={WHATSAPP_CHANNEL_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="animate-pulse-ring inline-flex w-full items-center justify-center rounded-xl bg-accent px-8 py-4 text-center text-base font-bold tracking-[0.08em] text-white transition duration-200 hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:text-lg"
      >
        JIUNGE SASA
      </a>
      <p className="text-center text-sm text-muted" aria-live="polite">
        {redirecting
          ? "Inakuelekeza kwenye WhatsApp Channel..."
          : "Ikiwa haujaelekezwa, bonyeza kitufe hapo juu."}
      </p>
    </div>
  );
}
