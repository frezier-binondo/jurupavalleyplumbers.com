"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ArrowRight } from "lucide-react";

export interface AccordionItem {
  question: string;
  answer: string;
  relatedHref?: string;
  relatedLabel?: string;
}

export function FaqAccordion({ items }: { items: AccordionItem[] }) {
  const [openIndices, setOpenIndices] = useState<number[]>(
    items.map((_, idx) => idx)
  );

  const toggle = (idx: number) => {
    setOpenIndices((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  return (
    <div className="space-y-4">
      {items.map((item, idx) => {
        const isOpen = openIndices.includes(idx);
        return (
          <div
            key={item.question}
            className={`overflow-hidden rounded-2xl border transition-colors ${
              isOpen
                ? "border-amber-300 bg-white shadow-md shadow-amber-900/5"
                : "border-slate-200 bg-white hover:border-sky-300"
            }`}
          >
            <button
              type="button"
              onClick={() => toggle(idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
            >
              <span className="font-display text-base font-bold text-navy-900 sm:text-lg">
                {item.question}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-orange-600 transition-transform duration-300 ${
                  isOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            <div
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="border-t border-slate-100 px-5 pb-5 pt-4 text-sm leading-7 text-slate-700 sm:px-6 sm:text-base">
                  <p>{item.answer}</p>
                  {item.relatedHref && item.relatedLabel && (
                    <div className="mt-3">
                      <Link
                        href={item.relatedHref}
                        className="body-link inline-flex items-center gap-1.5 text-sm"
                      >
                        <span>{item.relatedLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
