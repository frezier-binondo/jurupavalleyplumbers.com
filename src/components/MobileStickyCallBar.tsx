import { PhoneCall } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";

export function MobileStickyCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-orange-400/30 bg-navy-950/95 p-3 backdrop-blur-md md:hidden">
      <a
        href={SITE_CONFIG.phoneHref}
        aria-label="Call Jurupa Valley Plumbers Now"
        className="cta-pulse flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-orange-600 to-amber-500 px-5 py-3.5 font-display text-base font-extrabold text-white shadow-lg"
      >
        <PhoneCall className="h-5 w-5" aria-hidden="true" />
        <span>Call Now — 24/7 Local Plumber</span>
      </a>
    </div>
  );
}
