import { useState, useEffect } from "react";
import { Menu, X, Phone, MapPin, ArrowLeft } from "lucide-react";
import { NAV, SANSTHA } from "../data/site";
import { useScrollY } from "../hooks/useMotion";

export function SamparkPatti() {
  return (
    <div className="hidden bg-maroon-deep text-cream/75 lg:block">
      <div className="mx-auto flex max-w-shell items-center justify-between px-8 py-2">
        <p className="flex items-center gap-2 text-[13px]">
          <MapPin size={13} className="text-gold" />
          {SANSTHA.patta}, {SANSTHA.shahar}
        </p>
        <div className="flex items-center gap-5 text-[13px]">
          <span className="text-cream/45">चौकशीसाठी संपर्क :</span>
          {SANSTHA.phones.map((p, i) => (
            <a key={p} href={`tel:+91${SANSTHA.phonesRaw[i]}`} className="font-num text-[15px] tracking-wide transition-colors hover:text-gold">
              {p}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Navbar({ onEnroll }) {
  const y = useScrollY();
  const [open, setOpen] = useState(false);
  const stuck = y > 10;

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b transition-all duration-300 ${
          stuck ? "border-maroon/10 bg-cream/97 py-2 shadow-[0_4px_24px_-14px_rgba(28,21,18,.5)] backdrop-blur-md" : "border-transparent bg-cream py-3"
        }`}
      >
        <nav className="mx-auto flex max-w-shell items-center justify-between gap-4 px-4 sm:px-8">
          <a href="#mukhya" className="flex items-center gap-3">
            <img src="/img/logo.png" alt="" className={`w-auto transition-all duration-300 ${stuck ? "h-12" : "h-16"}`} />
            <span className="leading-tight">
              <span className="block font-display text-[19px] text-maroon sm:text-[22px]">वानखेडे कोचिंग क्लासेस</span>
              <span className="mt-0.5 block text-[11px] font-semibold tracking-[0.16em] text-ink/45">
                नांदेड · स्थापना {SANSTHA.sthapana}
              </span>
            </span>
          </a>

          <div className="hidden items-center gap-7 xl:flex">
            {NAV.map((n) => (
              <a key={n.l} href={n.h} className="underline-sweep text-[15px] font-medium text-ink/75 transition-colors hover:text-maroon">
                {n.l}
              </a>
            ))}
            <button
              onClick={onEnroll}
              className="rounded-md bg-maroon px-6 py-3 text-[15px] font-semibold text-cream transition-all duration-300 hover:bg-maroon-light hover:-translate-y-0.5"
            >
              प्रवेश घ्या
            </button>
          </div>

          <button onClick={() => setOpen(true)} aria-label="मेनू उघडा" className="rounded-md border border-maroon/20 p-2.5 text-maroon xl:hidden">
            <Menu size={20} />
          </button>
        </nav>
      </header>

      <div className={`fixed inset-0 z-[70] xl:hidden ${open ? "visible" : "invisible"}`}>
        <div
          className={`absolute inset-0 bg-maroon-deep transition-opacity duration-400 ${open ? "opacity-100" : "opacity-0"}`}
          onClick={() => setOpen(false)}
        />
        <div className="weave relative flex h-full flex-col px-6 pt-5">
          <div className="flex items-center justify-between">
            <img src="/img/logo.png" alt="" className="h-14 w-auto" />
            <button onClick={() => setOpen(false)} aria-label="मेनू बंद करा" className="rounded-md border border-cream/25 p-2.5 text-cream">
              <X size={20} />
            </button>
          </div>

          <div className="mt-9 flex-1 overflow-y-auto no-sb">
            {NAV.map((n, i) => (
              <a
                key={n.l}
                href={n.h}
                onClick={() => setOpen(false)}
                style={{ transitionDelay: `${open ? 110 + i * 50 : 0}ms` }}
                className={`flex items-center justify-between border-b border-cream/12 py-4 font-display text-[27px] text-cream transition-all duration-500 ${
                  open ? "translate-x-0 opacity-100" : "translate-x-5 opacity-0"
                }`}
              >
                {n.l}
                <ArrowLeft size={17} className="rotate-180 text-gold" />
              </a>
            ))}
          </div>

          <div className="border-t border-cream/12 py-6">
            <button onClick={() => { setOpen(false); onEnroll(); }} className="w-full rounded-md bg-gold py-4 text-center text-[16px] font-bold text-ink">
              प्रवेश घ्या
            </button>
            <div className="mt-5 space-y-2">
              {SANSTHA.phones.map((p, i) => (
                <a key={p} href={`tel:+91${SANSTHA.phonesRaw[i]}`} className="flex items-center gap-2.5 font-num text-[17px] text-cream/80">
                  <Phone size={13} className="text-gold" /> {p}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
