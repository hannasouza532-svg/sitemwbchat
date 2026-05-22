import { CheckIcon } from "./Icons";

const ITEMS = [
  "Next.js + TypeScript",
  "Mobile-first",
  "SEO técnico",
  "WhatsApp integrado",
  "Performance 9.6/10",
  "LGPD-ready",
];

export function TrustStrip() {
  return (
    <div className="trust-strip">
      <div className="wrap trust-strip-inner">
        {ITEMS.map((t) => (
          <span key={t} className="item">
            <CheckIcon /> {t}
          </span>
        ))}
      </div>
    </div>
  );
}
