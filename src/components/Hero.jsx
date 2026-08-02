import { ArrowLeft, Trophy, Sparkles } from "lucide-react";
import Reveal, { Kicker, Button } from "./Primitives";
import { useInView, useCountUp } from "../hooks/useMotion";
import { SANSTHA, AAKDE, MADHYAME, mr } from "../data/site";

export default function Hero({ onEnroll }) {
  const [ref, seen] = useInView(0.2);
  const varshe = useCountUp(SANSTHA.varshe, seen);

  return (
    <section id="mukhya" className="relative overflow-hidden bg-maroon">
      <div className="weave absolute inset-0" />
      <div className="rays absolute inset-x-0 bottom-0 h-2/3" />
      <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-maroon-light/40 blur-3xl" />
      <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />

      <div ref={ref} className="relative mx-auto max-w-shell px-4 pb-14 pt-12 sm:px-8 lg:pb-20 lg:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <Reveal>
              <Kicker dark>
                <Sparkles size={13} /> प्रवेश सुरू · शैक्षणिक वर्ष २०२६-२७
              </Kicker>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="mt-6 font-display text-[2.6rem] leading-[1.2] text-cream sm:text-[3.6rem] lg:text-[4rem]">
                {mr(Math.round(varshe))} वर्षांचा विश्वास,
                <br />
                <span className="text-gold-light">यशाची परंपरा</span> कायम
              </h1>
            </Reveal>

            <Reveal delay={140}>
              <p className="mt-6 max-w-xl text-[16.5px] leading-[1.9] text-cream/80">
                नांदेडमधील इयत्ता १ ली ते १० वी साठीचा विश्वासार्ह क्लास. मराठी, सेमी-इंग्रजी, इंग्रजी
                आणि CBSE — चारही माध्यमांच्या स्वतंत्र बॅचेस, आणि ८ वी पासूनच NEET फाउंडेशन.
              </p>
            </Reveal>

            <Reveal delay={190}>
              <div className="mt-7 inline-flex items-center gap-3 rounded-lg border border-cream/15 bg-maroon-deep/50 px-4 py-3">
                <img src="/img/logo.png" alt="" className="h-11 w-auto" />
                <div>
                  <p className="text-[12px] tracking-wide text-cream/50">मार्गदर्शन</p>
                  <p className="font-display text-[19px] text-gold-light">{SANSTHA.sanchalak} सर</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button onClick={onEnroll} variant="gold">
                  २०२६ बॅचसाठी नोंदणी करा
                  <ArrowLeft size={16} className="rotate-180 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
                <Button href="#nikal" variant="outlineLight">
                  <Trophy size={16} /> निकाल पहा
                </Button>
              </div>
            </Reveal>

            <Reveal delay={290}>
              <div className="mt-8 flex flex-wrap gap-2">
                {MADHYAME.map((m) => (
                  <span key={m} className="rounded-full border border-cream/20 px-3.5 py-1 text-[13px] text-cream/70">
                    {m} माध्यम
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          {/* थर-थर रचलेली दृश्य रचना */}
          <Reveal delay={160} className="lg:col-span-6">
            <div className="relative mx-auto max-w-lg lg:max-w-none lg:pl-6">
              <div className="absolute -inset-4 rounded-2xl border border-gold/20" />

              <div className="frame relative overflow-hidden rounded-xl border-4 border-gold/40 shadow-2xl">
                <img
                  src="/img/hero-felicitation.jpg"
                  alt="इयत्ता १० वी मध्ये प्रथम आलेल्या विद्यार्थ्याचा सत्कार"
                  className="aspect-[16/10] w-full object-cover"
                  width="1100"
                  height="628"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-maroon-deep/85 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-[12px] font-semibold tracking-wide text-gold">सत्कार समारंभ · २०२५-२६</p>
                  <p className="mt-1 font-display text-[21px] text-cream">प्रथम क्रमांक — मोटरसायकल बक्षीस</p>
                </div>
              </div>

              <div className="absolute -left-3 -top-6 rounded-xl bg-cream px-5 py-3.5 shadow-2xl sm:-left-8">
                <p className="text-[11px] font-semibold tracking-wide text-maroon">सर्वोच्च गुण</p>
                <p className="font-num text-[38px] font-bold leading-none text-maroon">
                  ९९.६०<span className="text-[20px]">%</span>
                </p>
                <p className="mt-0.5 text-[12px] text-ink/55">इयत्ता १० वी बोर्ड</p>
              </div>

              <div className="absolute -bottom-6 -right-2 flex items-center gap-2.5 rounded-xl bg-gold px-4 py-3 shadow-2xl sm:-right-6">
                <Trophy size={20} className="text-maroon" />
                <div className="leading-tight">
                  <p className="text-[11px] font-semibold text-maroon-deep">बक्षीस मिळाले</p>
                  <p className="font-display text-[16px] text-ink">२ विद्यार्थ्यांना</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-cream/15 lg:mt-20 lg:grid-cols-4">
            {AAKDE.map((a) => (
              <div key={a.k} className="bg-maroon-deep/60 px-5 py-6 text-center backdrop-blur-sm sm:py-7">
                <p className="font-num text-[34px] font-bold leading-none text-gold-light sm:text-[40px]">
                  {a.v}
                  <span className="text-[20px]">{a.suffix}</span>
                </p>
                <p className="mt-2 text-[13.5px] text-cream/65">{a.k}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
