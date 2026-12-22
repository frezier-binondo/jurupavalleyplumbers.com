import Link from "next/link";
import { CallNowButton } from "@/components/CallNowButton";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <p className="text-xs font-bold uppercase tracking-widest text-orange-600">
        404 — Page Not Found
      </p>
      <h1 className="mt-3 font-display text-3xl font-extrabold text-navy-900 sm:text-4xl">
        Need a Plumber in Jurupa Valley Right Away?
      </h1>
      <p className="mt-4 text-base leading-7 text-slate-600">
        The page you requested could not be found, but our 24/7 local phone dispatch is always open across 92509 and 91752.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <CallNowButton variant="emergency" pulse />
        <Link href="/" className="body-link text-base">
          Return to Home
        </Link>
        <Link href="/services" className="body-link text-base">
          Browse 9 Services
        </Link>
      </div>
    </div>
  );
}
