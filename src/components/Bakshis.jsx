import Reveal, { Shirshak } from "./Primitives";
import { BAKSHISE } from "../data/site";

export default function Bakshis() {
  return (
    <section id="bakshis" className="relative scroll-mt-24 overflow-hidden bg-maroon-deep py-16 sm:py-24">
      <div className="weave absolute inset-0" />
      <div className="rays absolute inset-x-0 bottom-0 h-full opacity-70" />
      <div className="absolute left-1/2 top-0 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-gold/12 blur-3xl" />

      <div className="relative mx-auto max-w-shell px-4 sm:px-8">
        <Shirshak
          dark
          center
          kicker="टार्गेट १० वी बोर्ड · २०२५-२६"
          title={<>स्वप्न मोठं बघा, <span className="text-gold-light">बक्षीस मोठं जिंका</span></>}
          upa="ही लॉटरी नाही आणि फी मधली सवलतही नाही. एप्रिलमध्ये जाहीर होणारी दोन बक्षिसे, बोर्डाचा निकाल लागलेल्या दिवशीच दिली जातात."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {BAKSHISE.map((b, i) => (
            <Reveal key={b.kramank} delay={i * 130} className="h-full">
              <article className="lift group relative flex h-full flex-col overflow-hidden rounded-2xl border border-gold/25 bg-maroon/40 p-7 backdrop-blur-sm hover:border-gold/60 sm:p-9">
                <div className="flex items-start justify-between">
                  <span className="grid h-14 w-14 place-items-center rounded-full border-2 border-gold/50 font-display text-[26px] text-gold-light">
                    {b.kramank}
                  </span>
                  <span className="rounded-full bg-gold/15 px-4 py-1.5 text-[13px] font-semibold text-gold-light ring-1 ring-gold/30">
                    {b.shirshak}
                  </span>
                </div>

                <div className="relative mt-8 flex h-44 items-center justify-center sm:h-52">
                  <div className="absolute h-32 w-full rounded-full bg-gold/12 blur-2xl" />
                  <img
                    src={b.img}
                    alt={b.bakshis}
                    className="relative max-h-full w-auto max-w-[88%] object-contain drop-shadow-2xl transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    loading="lazy"
                  />
                </div>

                <div className="mt-8 border-t border-cream/12 pt-6">
                  <h3 className="font-display text-[30px] leading-snug text-cream">{b.bakshis}</h3>
                  <p className="mt-3 text-[15px] leading-[1.85] text-cream/65">{b.varnan}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={180}>
          <p className="mx-auto mt-9 max-w-2xl text-center text-[13.5px] leading-relaxed text-cream/45">
            अट : बक्षीस SSC चा निकाल जाहीर झाल्यावर दिले जाते. किमान ७५% उपस्थिती आणि क्लासच्या सर्व
            अंतर्गत चाचण्या देणे आवश्यक आहे.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
