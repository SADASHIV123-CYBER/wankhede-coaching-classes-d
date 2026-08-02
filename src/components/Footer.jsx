import { Phone, MapPin, Instagram, Facebook, ArrowLeft } from "lucide-react";
import Reveal, { Ornament } from "./Primitives";
import { NAV, SANSTHA } from "../data/site";

const ABHYASKRAM = [
  "इयत्ता १ ली ते ८ वी",
  "इयत्ता ९ वी व १० वी",
  "CBSE बोर्ड",
  "सेमी-इंग्रजी व इंग्रजी",
  "NEET फाउंडेशन",
];

export function AavahanPatti({ onEnroll }) {
  return (
    <section className="relative overflow-hidden bg-gold py-14">
      <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "repeating-linear-gradient(45deg,#3D0C0C 0 2px,transparent 2px 12px)" }} />
      <div className="relative mx-auto flex max-w-shell flex-col items-center gap-7 px-4 text-center sm:px-8 lg:flex-row lg:justify-between lg:text-right">
        <Reveal>
          <h2 className="font-display text-[1.9rem] leading-snug text-maroon-deep sm:text-[2.6rem]">
            जागा मर्यादित आहेत — आजच प्रवेश निश्चित करा
          </h2>
          <p className="mt-3 text-[16px] text-maroon-deep/75">
            वर्ग पाहून, सरांशी बोलून मगच निर्णय घ्या. आम्ही तुमची वाट पाहतोय.
          </p>
        </Reveal>
        <Reveal delay={90}>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <button
              onClick={onEnroll}
              className="group inline-flex items-center justify-center gap-2 rounded-md bg-maroon-deep px-7 py-4 text-[15.5px] font-semibold text-cream transition-all duration-300 hover:-translate-y-0.5 hover:bg-maroon"
            >
              नोंदणी करा
              <ArrowLeft size={16} className="rotate-180 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <a
              href={`tel:+91${SANSTHA.phonesRaw[0]}`}
              className="inline-flex items-center justify-center gap-2 rounded-md border-2 border-maroon-deep px-7 py-4 font-num text-[19px] font-semibold text-maroon-deep transition-colors hover:bg-maroon-deep hover:text-cream"
            >
              <Phone size={16} /> {SANSTHA.phones[0]}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function Footer() {
  return (
    <footer id="sampark" className="weave scroll-mt-24 bg-maroon-deep pt-16">
      <div className="mx-auto max-w-shell px-4 sm:px-8">
        <div className="grid gap-11 pb-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4">
              <img src="/img/logo.png" alt="" className="h-20 w-auto" />
              <div>
                <p className="font-display text-[24px] leading-tight text-cream">वानखेडे कोचिंग क्लासेस</p>
                <p className="mt-1 text-[13px] tracking-wide text-gold">नांदेड · स्थापना {SANSTHA.sthapana}</p>
              </div>
            </div>
            <p className="mt-6 max-w-sm text-[15px] leading-[1.9] text-cream/60">
              {SANSTHA.sanchalak} सरांच्या मार्गदर्शनाखाली गेली १२ वर्षे नांदेडमधील विद्यार्थ्यांना
              इयत्ता १० वी बोर्ड, CBSE आणि NEET फाउंडेशनसाठी तयार केले जाते.
            </p>
            <div className="mt-6 flex gap-3">
              <a href={SANSTHA.instagram} aria-label="Instagram" className="grid h-11 w-11 place-items-center rounded-lg border border-cream/20 text-cream/70 transition-all hover:border-gold hover:bg-gold hover:text-maroon-deep">
                <Instagram size={18} />
              </a>
              <a href={SANSTHA.facebook} aria-label="Facebook" className="grid h-11 w-11 place-items-center rounded-lg border border-cream/20 text-cream/70 transition-all hover:border-gold hover:bg-gold hover:text-maroon-deep">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <p className="text-[13.5px] font-semibold tracking-wide text-gold">विभाग</p>
            <ul className="mt-5 space-y-3">
              {NAV.map((n) => (
                <li key={n.l}>
                  <a href={n.h} className="underline-sweep text-[14.5px] text-cream/65 transition-colors hover:text-cream">
                    {n.l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-[13.5px] font-semibold tracking-wide text-gold">अभ्यासक्रम</p>
            <ul className="mt-5 space-y-3">
              {ABHYASKRAM.map((a) => (
                <li key={a} className="text-[14.5px] leading-snug text-cream/65">{a}</li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[13.5px] font-semibold tracking-wide text-gold">संपर्क</p>
            <p className="mt-5 flex gap-2.5 text-[14.5px] leading-[1.85] text-cream/65">
              <MapPin size={16} className="mt-1 shrink-0 text-gold/70" />
              <span>{SANSTHA.patta},<br />{SANSTHA.shahar}</span>
            </p>
            <div className="mt-5 space-y-2.5">
              {SANSTHA.phones.map((p, i) => (
                <a
                  key={p}
                  href={`tel:+91${SANSTHA.phonesRaw[i]}`}
                  className="flex items-center gap-2.5 font-num text-[19px] text-cream/80 transition-colors hover:text-gold"
                >
                  <Phone size={14} className="text-gold/70" /> {p}
                </a>
              ))}
            </div>
          </div>
        </div>

        <Ornament dark className="pb-8" />

        <div className="flex flex-col items-center justify-between gap-3 border-t border-cream/12 py-6 sm:flex-row">
          <p className="text-[13px] text-cream/45">
            © {new Date().getFullYear()} वानखेडे कोचिंग क्लासेस, नांदेड. सर्व हक्क राखीव.
          </p>
          <p className="text-[13px] text-cream/45">
            संकेतस्थळ निर्मिती : <span className="font-semibold text-cream/70">Shiv Solutions</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
