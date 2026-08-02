import Reveal, { Shirshak } from "./Primitives";
import { VAISHISHTYE, mr } from "../data/site";

export default function Vaishishtye() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-shell px-4 sm:px-8">
        <Shirshak
          center
          kicker="आमची वैशिष्ट्ये"
          title={<>प्रवेशाच्या वेळी दिलेली आश्वासने नाहीत</>}
          upa="खाली दिलेली प्रत्येक गोष्ट वेळापत्रकात बसवलेली आहे. कोणताही पालक कधीही येऊन त्याची नोंद पाहू शकतो."
        />

        <div className="mt-14 grid gap-x-8 gap-y-2 md:grid-cols-2 lg:grid-cols-3">
          {VAISHISHTYE.map((v, i) => (
            <Reveal key={v.t} delay={(i % 3) * 80} className="h-full">
              <div className="group h-full rounded-2xl border border-maroon/10 bg-cream p-7 transition-all duration-500 hover:border-gold hover:bg-white hover:shadow-lg">
                <span className="font-num text-[15px] font-semibold tracking-widest text-gold-dark">
                  {mr(String(i + 1).padStart(2, "0"))}
                </span>
                <h3 className="mt-3 font-display text-[23px] leading-snug text-maroon">{v.t}</h3>
                <p className="mt-3 text-[14.5px] leading-[1.85] text-ink/65">{v.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
