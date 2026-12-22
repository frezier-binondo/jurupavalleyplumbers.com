import { AlertTriangle, CheckCircle2, ClipboardList } from "lucide-react";
import { CallNowButton } from "@/components/CallNowButton";

interface CallerPrepBoxProps {
  serviceContext: string;
  whenToCall: string[];
  whatToHaveReady: string[];
}

export function CallerPrepBox({
  serviceContext,
  whenToCall,
  whatToHaveReady,
}: CallerPrepBoxProps) {
  return (
    <section className="my-12 rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-amber-50/40 p-6 shadow-sm sm:p-8">
      <div className="mb-6 flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-800">
            Phone-Only Fast Dispatch
          </span>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
            Before You Call About {serviceContext}
          </h2>
          <p className="mt-1 text-sm text-slate-600 sm:text-base">
            No web forms or waiting on email replies. One quick phone call connects you directly to local dispatch.
          </p>
        </div>
        <CallNowButton variant="emergency" pulse className="shrink-0" />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-red-100 bg-red-50/60 p-5">
          <div className="mb-3 flex items-center gap-2.5 text-red-800">
            <AlertTriangle className="h-5 w-5 shrink-0" aria-hidden="true" />
            <h3 className="font-display text-lg font-bold">
              When Professional Help Is Needed Immediately
            </h3>
          </div>
          <ul className="space-y-2.5 text-sm leading-6 text-slate-700 sm:text-base">
            {whenToCall.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-sky-100 bg-sky-50/60 p-5">
          <div className="mb-3 flex items-center gap-2.5 text-navy-900">
            <ClipboardList className="h-5 w-5 shrink-0 text-sky-700" aria-hidden="true" />
            <h3 className="font-display text-lg font-bold">
              What Callers Should Have Ready
            </h3>
          </div>
          <ul className="space-y-2.5 text-sm leading-6 text-slate-700 sm:text-base">
            {whatToHaveReady.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-700" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
