import { TICKER } from "../data/site";

export default function Ticker() {
  return (
    <div className="overflow-hidden border-y-2 border-gold-dark/30 bg-gold py-2.5">
      <div className="flex w-max animate-marquee gap-8">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex gap-8" aria-hidden={copy === 1}>
            {TICKER.map((t) => (
              <span key={t} className="flex items-center gap-8 whitespace-nowrap text-[14.5px] font-semibold text-maroon-deep">
                {t}
                <span className="text-[8px] text-maroon/50">◆</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
