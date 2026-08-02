import { Medal, Check } from "lucide-react";
import Reveal, { Shirshak } from "./Primitives";
import { HUSHAR } from "../data/site";

export default function Nikal() {
  return (
    <section id="nikal" className="grain relative scroll-mt-24 bg-cream py-16 sm:py-24">
      <div className="mx-auto max-w-shell px-4 sm:px-8">
        <Shirshak
          center
          kicker="इयत्ता १० वी बोर्ड परीक्षा · २०२५-२६"
          title={<>अभिमानास्पद यश</>}
          upa="एकाच बॅचमधील दोन विद्यार्थ्यांनी ९७ टक्क्यांचा टप्पा ओलांडला. एप्रिलमध्ये जाहीर केलेले बक्षीस दोघांनाही त्यांच्या कुटुंबासमोर देण्यात आले."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {HUSHAR.map((h, i) => (
            <Reveal key={h.nav} delay={i * 120} className="h-full">
              <article className="lift group flex h-full flex-col overflow-hidden rounded-2xl border border-maroon/12 bg-white shadow-sm">
                <div className="frame relative overflow-hidden">
                  <img src={h.photo} alt={`${h.nav} यांचा सत्कार`} className="aspect-[16/10] w-full object-cover" loading="lazy" />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-maroon px-3.5 py-1.5 text-[12.5px] font-semibold text-cream">
                    <Medal size={13} className="text-gold" /> {h.kramank}
                  </span>
                  <div className="absolute bottom-4 right-4 rounded-xl bg-gold px-4 py-2 text-center shadow-lg">
                    <p className="font-num text-[30px] font-bold leading-none text-maroon-deep">
                      {h.tkke}<span className="text-[17px]">%</span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="font-display text-[27px] leading-snug text-ink">{h.nav}</h3>

                  <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                    {h.vishay.map(([v, g, ekun]) => (
                      <div key={v} className="flex items-center justify-between rounded-lg border border-maroon/10 bg-cream px-4 py-2.5">
                        <span className="text-[14.5px] text-ink/75">{v}</span>
                        <span className="font-num text-[19px] font-semibold text-leaf">
                          {g}<span className="text-ink/35">/{ekun}</span>
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-auto flex items-center gap-2 border-t border-dashed border-maroon/15 pt-5 text-[14.5px]">
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-leaf/10">
                      <Check size={13} className="text-leaf" strokeWidth={3} />
                    </span>
                    <span className="text-ink/70">बक्षीस मिळाले :</span>
                    <span className="font-semibold text-maroon">{h.bakshis}</span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={180}>
          <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-maroon/12 lg:grid-cols-4">
            {[
              ["१००/१००", "विज्ञान व गणितात पैकीच्या पैकी"],
              ["९९.६०%", "यावर्षीचे सर्वोच्च गुण"],
              ["२४००+", "आजवर घडवलेले विद्यार्थी"],
              ["१२ वर्षे", "बोर्ड निकालाची परंपरा"],
            ].map(([n, l]) => (
              <div key={l} className="bg-cream px-5 py-6 text-center">
                <p className="font-num text-[28px] font-bold leading-none text-maroon">{n}</p>
                <p className="mt-2 text-[13.5px] leading-snug text-ink/60">{l}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
