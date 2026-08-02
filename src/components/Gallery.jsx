import { useState, useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight, Camera, Maximize2 } from "lucide-react";
import Reveal, { Shirshak } from "./Primitives";
import { GALLERY, mr } from "../data/site";

function Chitra({ item, index }) {
  if (item.src) {
    return <img src={item.src} alt={item.cap} className="h-full w-full object-cover" loading="lazy" />;
  }
  return (
    <div className="weave flex h-full w-full flex-col items-center justify-center gap-2.5 bg-maroon-dark">
      <Camera size={26} className="text-gold/50" strokeWidth={1.3} />
      <span className="font-num text-[15px] tracking-widest text-cream/35">छायाचित्र {mr(index + 1)}</span>
    </div>
  );
}

export default function Gallery() {
  const [index, setIndex] = useState(null);

  const move = useCallback(
    (d) => setIndex((p) => (p === null ? p : (p + d + GALLERY.length) % GALLERY.length)),
    []
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, move]);

  const active = index !== null ? GALLERY[index] : null;

  return (
    <section id="gallery" className="scroll-mt-24 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-shell px-4 sm:px-8">
        <Shirshak
          center
          kicker="आनंद नगर रोड, वसंत नगर"
          title={<>आमचा परिसर आणि क्षण</>}
          upa="वर्ग, कार्यक्रम आणि यशाचे क्षण — २०२५-२६ या वर्षातील छायाचित्रे."
        />

        <div className="mt-12 grid auto-rows-[180px] grid-cols-1 gap-3 md:auto-rows-[195px] md:grid-cols-12">
          {GALLERY.map((item, i) => (
            <Reveal key={item.cap} delay={i * 50} className={item.span}>
              <button
                onClick={() => setIndex(i)}
                className="frame group relative h-full min-h-[180px] w-full overflow-hidden rounded-xl border border-maroon/12 bg-maroon-dark text-right"
              >
                <Chitra item={item} index={i} />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/15 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-left">
                  <span className="rounded-full bg-gold px-2.5 py-0.5 text-[11.5px] font-semibold text-maroon-deep">
                    {item.tag}
                  </span>
                  <p className="cap-in mt-2 font-display text-[17px] leading-snug text-cream">{item.cap}</p>
                </div>
                <span className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-cream/15 opacity-0 backdrop-blur transition-opacity duration-500 group-hover:opacity-100">
                  <Maximize2 size={14} className="text-cream" />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {active && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-maroon-deep/96 p-4 backdrop-blur-sm" role="dialog" aria-modal="true">
          <button onClick={() => setIndex(null)} aria-label="बंद करा" className="absolute right-4 top-4 rounded-full border border-cream/25 p-3 text-cream transition-colors hover:border-gold hover:text-gold">
            <X size={19} />
          </button>
          <button onClick={() => move(-1)} aria-label="मागील" className="absolute left-3 rounded-full border border-cream/25 p-3 text-cream transition-colors hover:border-gold hover:text-gold sm:left-8">
            <ChevronLeft size={19} />
          </button>
          <button onClick={() => move(1)} aria-label="पुढील" className="absolute right-3 rounded-full border border-cream/25 p-3 text-cream transition-colors hover:border-gold hover:text-gold sm:right-8">
            <ChevronRight size={19} />
          </button>

          <figure className="w-full max-w-4xl">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border-2 border-gold/30">
              <Chitra item={active} index={index} />
            </div>
            <figcaption className="mt-4 flex items-end justify-between gap-6">
              <div>
                <span className="rounded-full bg-gold px-3 py-0.5 text-[12px] font-semibold text-maroon-deep">{active.tag}</span>
                <p className="mt-2 font-display text-[21px] text-cream">{active.cap}</p>
              </div>
              <span className="shrink-0 font-num text-[17px] text-cream/50">
                {mr(index + 1)} / {mr(GALLERY.length)}
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
