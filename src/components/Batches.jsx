import { CalendarDays, ArrowLeft, Users } from "lucide-react";
import Reveal, { Shirshak } from "./Primitives";
import { BATCHES, MADHYAME, mr } from "../data/site";

export default function Batches({ onEnroll }) {
  return (
    <section id="batches" className="grain scroll-mt-24 bg-cream-200 py-16 sm:py-24">
      <div className="mx-auto max-w-shell px-4 sm:px-8">
        <Shirshak
          center
          kicker="इयत्ता १० वी · २०२६-२७"
          title={<>चार बॅचेस, चार सुरुवातीचे टप्पे</>}
          upa="प्रत्येक बॅचमधील जागा ठरवून मर्यादित ठेवल्या आहेत, जेणेकरून प्रत्येक विद्यार्थ्यावर शिक्षकाचे लक्ष राहील."
        />

        <Reveal delay={100}>
          <div className="mt-9 flex flex-wrap justify-center gap-2">
            {MADHYAME.map((m) => (
              <span key={m} className="rounded-full border border-maroon/15 bg-white px-4 py-1.5 text-[13.5px] font-medium text-ink/75">
                {m} माध्यम
              </span>
            ))}
          </div>
        </Reveal>

        <div className="mt-11 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {BATCHES.map((b, i) => {
            const bharlele = Math.round(((b.ekun - b.jaga) / b.ekun) * 100);
            const kami = b.jaga <= 12;
            return (
              <Reveal key={b.nav} delay={i * 90} className="h-full">
                <article
                  className={`lift group flex h-full flex-col rounded-2xl border-2 bg-white p-6 ${
                    kami ? "border-gold" : "border-maroon/10 hover:border-maroon/30"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-num text-[15px] font-semibold tracking-wide text-maroon/40">
                      बॅच {mr(String(i + 1).padStart(2, "0"))}
                    </span>
                    {kami && (
                      <span className="rounded-full bg-maroon px-3 py-1 text-[11.5px] font-semibold text-cream">
                        जागा संपत आल्या
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-display text-[26px] leading-snug text-maroon">{b.nav}</h3>
                  <p className="mt-2 text-[14.5px] leading-[1.8] text-ink/65">{b.uddesh}</p>

                  <div className="mt-5 flex items-center gap-2.5 rounded-lg bg-maroon-deep px-4 py-3">
                    <CalendarDays size={15} className="shrink-0 text-gold" />
                    <span className="text-[14.5px] font-medium text-cream">सुरुवात : {b.suru}</span>
                  </div>

                  <ul className="mt-5 flex-1 space-y-2.5">
                    {b.mudde.map((m) => (
                      <li key={m} className="flex gap-2.5 text-[14px] leading-[1.7] text-ink/70">
                        <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />
                        {m}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6">
                    <div className="flex items-center justify-between text-[13px]">
                      <span className="flex items-center gap-1.5 text-ink/55">
                        <Users size={13} /> शिल्लक जागा
                      </span>
                      <span className="font-num text-[17px] font-semibold text-maroon">
                        {mr(b.jaga)} / {mr(b.ekun)}
                      </span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-maroon/10">
                      <div className={`h-full rounded-full ${kami ? "bg-maroon" : "bg-gold"}`} style={{ width: `${bharlele}%` }} />
                    </div>
                  </div>

                  <button
                    onClick={onEnroll}
                    className="mt-6 flex items-center justify-center gap-2 rounded-md border-2 border-maroon/20 py-3 text-[14.5px] font-semibold text-maroon transition-all duration-300 group-hover:border-maroon group-hover:bg-maroon group-hover:text-cream"
                  >
                    जागा राखून ठेवा
                    <ArrowLeft size={15} className="rotate-180" />
                  </button>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
