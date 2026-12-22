import Link from "next/link";
import { ExternalLink } from "lucide-react";

export type InlineSegment =
  | string
  | {
      text: string;
      href: string;
      external?: boolean;
    };

export type RichParagraph = InlineSegment[];

interface RichTextProps {
  paragraphs: RichParagraph[];
  dark?: boolean;
  className?: string;
}

export function RichText({ paragraphs, dark = false, className = "" }: RichTextProps) {
  const linkClass = dark ? "body-link-dark" : "body-link";
  const textClass = dark ? "text-slate-200" : "text-slate-700";

  return (
    <div className={`space-y-4 text-base leading-7 sm:text-[17px] sm:leading-8 ${textClass} ${className}`}>
      {paragraphs.map((segments, pIdx) => (
        <p key={pIdx}>
          {segments.map((seg, sIdx) => {
            if (typeof seg === "string") {
              return <span key={sIdx}>{seg}</span>;
            }
            if (seg.external) {
              return (
                <a
                  key={sIdx}
                  href={seg.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${linkClass} inline-flex items-baseline gap-1`}
                >
                  <span>{seg.text}</span>
                  <ExternalLink className="inline h-3.5 w-3.5 shrink-0 translate-y-0.5" aria-hidden="true" />
                </a>
              );
            }
            return (
              <Link key={sIdx} href={seg.href} className={linkClass}>
                {seg.text}
              </Link>
            );
          })}
        </p>
      ))}
    </div>
  );
}
