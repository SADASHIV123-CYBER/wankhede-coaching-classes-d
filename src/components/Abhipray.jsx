import { Quote } from "lucide-react";
import Reveal, { Shirshak } from "./Primitives";
import { ABHIPRAY } from "../data/site";

export default function Abhipray() {
  return (
    <section className="grain bg-cream-200 py-16 sm:py-24">
      <div className="mx-auto max-w-shell px-4 sm:px-8">
        <Shirshak center kicker="पालकांचे अभिप्राय" title={<>नांदेडमधील कुटुंबे काय म्हणतात</>} />

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {ABHIPRAY.map((a, i) => (
            <Reveal key={a.n} delay={i * 100} className="h-full">
              <figure className="lift flex h-full flex-col rounded-2xl border border-maroon/10 bg-white p-7">
                <Quote size={26} className="text-gold" />
                <blockquote className="mt-4 flex-1 text-[15.5px] leading-[1.95] text-ink/75">{a.q}</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-maroon/10 pt-5">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-maroon font-display text-[19px] text-gold-light">
                    {a.n.trim()[0]}
                  </span>
                  <span>
                    <span className="block text-[15px] font-semibold text-ink">{a.n}</span>
                    <span className="block text-[13px] text-ink/55">{a.r}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
